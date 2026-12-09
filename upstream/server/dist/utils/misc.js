import { BadRequestException } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule, } from '@nestjs/swagger';
import { get, isArray, isDate, isEmpty, isObject, orderBy, unset } from 'lodash-es';
import { cleanupOpenApiDoc } from 'nestjs-zod';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import picomatch from 'picomatch';
import { CLIP_MODEL_INFO, JOBS_ASSET_PAGINATION_SIZE, endpointTags, serverVersion } from "../constants.js";
import { extraModels } from "../decorators.js";
import { ApiCustomExtension, ImmichCookie, ImmichHeader, MetadataKey } from "../enum.js";
export class ImmichStartupError extends Error {
}
export const isStartUpError = (error) => error instanceof ImmichStartupError;
export const getKeyByValue = (object, value) => Object.keys(object).find((key) => object[key] === value);
export const getMethodNames = (instance) => {
    const ctx = Object.getPrototypeOf(instance);
    const methods = [];
    for (const property of Object.getOwnPropertyNames(ctx)) {
        const descriptor = Object.getOwnPropertyDescriptor(ctx, property);
        if (!descriptor || descriptor.get || descriptor.set) {
            continue;
        }
        const handler = instance[property];
        if (typeof handler !== 'function') {
            continue;
        }
        methods.push(property);
    }
    return methods;
};
export const getExternalDomain = (server, defaultDomain = 'https://my.immich.app') => server.externalDomain || defaultDomain;
export const getKeysDeep = (target, path = []) => {
    if (!target || typeof target !== 'object') {
        return [];
    }
    const obj = target;
    const properties = [];
    for (const key of Object.keys(obj)) {
        const value = obj[key];
        if (value === undefined) {
            continue;
        }
        if (isObject(value) && !isArray(value) && !isDate(value)) {
            properties.push(...getKeysDeep(value, [...path, key]));
            continue;
        }
        properties.push([...path, key].join('.'));
    }
    return properties;
};
export const unsetDeep = (object, key) => {
    const parts = key.split('.');
    while (parts.length > 0) {
        unset(object, parts);
        parts.pop();
        if (!isEmpty(get(object, parts))) {
            break;
        }
    }
    return isEmpty(object) ? undefined : object;
};
const isMachineLearningEnabled = (machineLearning) => machineLearning.enabled;
export const isSmartSearchEnabled = (machineLearning) => isMachineLearningEnabled(machineLearning) && machineLearning.clip.enabled;
export const isOcrEnabled = (machineLearning) => isMachineLearningEnabled(machineLearning) && machineLearning.ocr.enabled;
export const isFacialRecognitionEnabled = (machineLearning) => isMachineLearningEnabled(machineLearning) && machineLearning.facialRecognition.enabled;
export const isDuplicateDetectionEnabled = (machineLearning) => isSmartSearchEnabled(machineLearning) && machineLearning.duplicateDetection.enabled;
export const isFaceImportEnabled = (metadata) => metadata.faces.import;
export const handlePromiseError = (promise, logger) => {
    promise.catch((error) => logger.error(`Promise error: ${error}`, error?.stack));
};
export const hasSomeDefined = (values) => values.some((value) => value !== undefined);
export const findOrFail = async (find, entity) => {
    const value = await find();
    if (!value) {
        throw new BadRequestException(`${entity} not found`);
    }
    return value;
};
export async function* batched(items, size = JOBS_ASSET_PAGINATION_SIZE) {
    let batch = [];
    for await (const item of items) {
        batch.push(item);
        if (batch.length < size) {
            continue;
        }
        yield batch;
        batch = [];
    }
    if (batch.length > 0) {
        yield batch;
    }
}
function cleanModelName(modelName) {
    const token = modelName.split('/').at(-1);
    if (!token) {
        throw new Error(`Invalid model name: ${modelName}`);
    }
    return token.replaceAll(':', '_');
}
export function getCLIPModelInfo(modelName) {
    const modelInfo = CLIP_MODEL_INFO[cleanModelName(modelName)];
    if (!modelInfo) {
        throw new Error(`Unknown CLIP model: ${modelName}`);
    }
    return modelInfo;
}
function sortKeys(target) {
    if (!target || typeof target !== 'object' || Array.isArray(target)) {
        return target;
    }
    const result = {};
    const keys = Object.keys(target).toSorted();
    for (const key of keys) {
        result[key] = sortKeys(target[key]);
    }
    return result;
}
export const routeToErrorMessage = (methodName) => 'Failed to ' + methodName.replaceAll(/[A-Z]+/g, (letter) => ` ${letter.toLowerCase()}`);
const isSchema = (schema) => {
    return !(typeof schema === 'string' || '$ref' in schema);
};
const patchOpenAPI = (document) => {
    const removeOpenApi30IncompatibleKeys = (target) => {
        if (!target || typeof target !== 'object') {
            return;
        }
        if (Array.isArray(target)) {
            for (const item of target) {
                removeOpenApi30IncompatibleKeys(item);
            }
            return;
        }
        const object = target;
        delete object.propertyNames;
        delete object.contentEncoding;
        for (const value of Object.values(object)) {
            removeOpenApi30IncompatibleKeys(value);
        }
    };
    document.paths = sortKeys(document.paths);
    removeOpenApi30IncompatibleKeys(document);
    if (document.components?.schemas) {
        const schemas = document.components.schemas;
        for (const schema of Object.values(schemas)) {
            delete schema.id;
            for (const [key, value] of Object.entries(schema.properties ?? {})) {
                if (!(ApiCustomExtension.Required in value)) {
                    continue;
                }
                delete value[ApiCustomExtension.Required];
                (schema.required ??= []).push(key);
            }
        }
        document.components.schemas = sortKeys(schemas);
        const errors = [];
        for (const [schemaName, schema] of Object.entries(schemas)) {
            if (!schema.properties) {
                continue;
            }
            schema.properties = sortKeys(schema.properties);
            for (const [key, initialValue] of Object.entries(schema.properties)) {
                if (typeof initialValue === 'string' || !isSchema(initialValue)) {
                    continue;
                }
                let value = initialValue;
                if (value.type === 'array' && value.items) {
                    value = value.items;
                }
                if (!(isSchema(value) && value.type === 'number')) {
                    continue;
                }
                if (value.format === 'float') {
                    errors.push(`Invalid number format: ${schemaName}.${key}=float (use double instead). `);
                }
                if (!value.format) {
                    errors.push(`${schemaName}.${key} is a number (not an integer) and requires a format (e.g .meta({ format: 'double' })). `);
                }
            }
            schema.required?.sort();
            if (errors.length > 0) {
                throw new Error(`Schema validation failed:\n  ${errors.join('\n  ')}`);
            }
        }
    }
    for (const [key, value] of Object.entries(document.paths)) {
        const newKey = key.replace('/api/', '/');
        delete document.paths[key];
        document.paths[newKey] = value;
    }
    for (const path of Object.values(document.paths)) {
        const operations = {
            get: path.get,
            put: path.put,
            post: path.post,
            delete: path.delete,
            options: path.options,
            head: path.head,
            patch: path.patch,
            trace: path.trace,
        };
        for (const operation of Object.values(operations)) {
            if (!operation) {
                continue;
            }
            if (operation.summary === '') {
                delete operation.summary;
            }
            if (operation.description === '') {
                delete operation.description;
            }
            if (operation.operationId) {
            }
            if (operation.parameters) {
                operation.parameters = orderBy(operation.parameters, 'name');
            }
        }
    }
    return document;
};
export const useSwagger = (app, { write }) => {
    const builder = new DocumentBuilder()
        .setTitle('Immich')
        .setDescription('Immich API')
        .setVersion(serverVersion.toString())
        .addBearerAuth({
        type: 'http',
        scheme: 'Bearer',
        in: 'header',
    })
        .addCookieAuth(ImmichCookie.AccessToken)
        .addApiKey({
        type: 'apiKey',
        in: 'header',
        name: ImmichHeader.ApiKey,
    }, MetadataKey.ApiKeySecurity)
        .addServer('/api');
    for (const [tag, description] of Object.entries(endpointTags)) {
        builder.addTag(tag, description);
    }
    const config = builder.build();
    const options = {
        operationIdFactory: (controllerKey, methodKey) => methodKey,
        extraModels,
        ignoreGlobalPrefix: true,
    };
    const specification = SwaggerModule.createDocument(app, config, options);
    const openApiDoc = cleanupOpenApiDoc(specification);
    const customOptions = {
        swaggerOptions: {
            persistAuthorization: true,
        },
        jsonDocumentUrl: '/api/spec.json',
        yamlDocumentUrl: '/api/spec.yaml',
        customSiteTitle: 'Immich API Documentation',
    };
    SwaggerModule.setup('doc', app, openApiDoc, customOptions);
    if (!write) {
        return;
    }
    const outputPath = path.resolve(process.cwd(), '../open-api/immich-openapi-specs.json');
    writeFileSync(outputPath, JSON.stringify(patchOpenAPI(openApiDoc), null, 2), { encoding: 'utf8' });
};
export const createLibraryMatcher = ({ importPaths, exclusionPatterns, }) => {
    const isExcluded = picomatch(exclusionPatterns, { nocase: true });
    return (path) => importPaths.some((importPath) => path.startsWith(importPath)) && !isExcluded(path);
};
export function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
//# sourceMappingURL=misc.js.map
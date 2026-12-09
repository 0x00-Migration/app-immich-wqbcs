import { BeforeUpdateTrigger, Column } from '@immich/sql-tools';
import { SetMetadata, applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { chunk, flatten } from 'lodash-es';
import { ApiCustomExtension, ApiTag, MetadataKey } from "./enum.js";
import { immich_uuid_v7, updated_at } from "./schema/functions.js";
const GeneratedUuidV7Column = (options = {}) => Column({ ...options, type: 'uuid', nullable: false, default: () => `${immich_uuid_v7.name}()` });
export const UpdateIdColumn = (options = {}) => GeneratedUuidV7Column(options);
export const CreateIdColumn = (options = {}) => GeneratedUuidV7Column(options);
export const PrimaryGeneratedUuidV7Column = () => GeneratedUuidV7Column({ primary: true });
export const UpdatedAtTrigger = (name) => BeforeUpdateTrigger({
    name,
    scope: 'row',
    function: updated_at,
});
export const DATABASE_PARAMETER_CHUNK_SIZE = 65_500;
function chunks(collection, size) {
    if (collection instanceof Set) {
        const result = [];
        let chunk = new Set();
        for (const element of collection) {
            chunk.add(element);
            if (chunk.size !== size) {
                continue;
            }
            result.push(chunk);
            chunk = new Set();
        }
        if (chunk.size > 0) {
            result.push(chunk);
        }
        return result;
    }
    return chunk(collection, size);
}
export function Chunked(options = {}) {
    return (target, propertyKey, descriptor) => {
        const originalMethod = descriptor.value;
        const parameterIndex = options.paramIndex ?? 0;
        const chunkSize = options.chunkSize || DATABASE_PARAMETER_CHUNK_SIZE;
        const mergeFn = options.mergeFn;
        descriptor.value = function (...arguments_) {
            const argument = arguments_[parameterIndex];
            if ((Array.isArray(argument) && argument.length <= chunkSize) ||
                (argument instanceof Set && argument.size <= chunkSize)) {
                return originalMethod.apply(this, arguments_);
            }
            return Promise.all(chunks(argument, chunkSize).map((chunk) => {
                return Reflect.apply(originalMethod, this, [
                    ...arguments_.slice(0, parameterIndex),
                    chunk,
                    ...arguments_.slice(parameterIndex + 1),
                ]);
            })).then((results) => (mergeFn ? mergeFn(results) : results));
        };
    };
}
export function ChunkedArray(options) {
    return Chunked({ ...options, mergeFn: flatten });
}
export function ChunkedSet(options) {
    return Chunked({ ...options, mergeFn: (args) => args.reduce((unionSet, set) => unionSet.union(set)) });
}
const UUID = '00000000-0000-4000-a000-000000000000';
const UUID_1 = '00000000-0000-4000-a000-000000000001';
export const DummyValue = {
    UUID,
    UUID_1,
    UUID_SET: new Set([UUID]),
    PAGINATION: { take: 10, skip: 0 },
    EMAIL: 'user@immich.app',
    STRING: 'abcdefghi',
    NUMBER: 50,
    BUFFER: Buffer.from('abcdefghi'),
    DATE: new Date(),
    TIME_BUCKET: '2024-01-01T00:00:00.000Z',
    BOOLEAN: true,
    VECTOR: JSON.stringify(Array.from({ length: 512 }, () => 0)),
};
export const GENERATE_SQL_KEY = 'generate-sql-key';
export const Telemetry = (options) => SetMetadata(MetadataKey.TelemetryEnabled, options?.enabled ?? true);
export const GenerateSql = (...options) => SetMetadata(GENERATE_SQL_KEY, options);
export const OnEvent = (config) => SetMetadata(MetadataKey.EventConfig, config);
export const OnJob = (config) => SetMetadata(MetadataKey.JobConfig, config);
export const Endpoint = ({ history, ...options }) => {
    const decorators = [];
    const extensions = history?.getExtensions() ?? {};
    if (!extensions[ApiCustomExtension.History]) {
        console.log(`Missing history for endpoint: ${options.summary}`);
    }
    if (history?.isDeprecated()) {
        options.deprecated = true;
        decorators.push(ApiTags(ApiTag.Deprecated));
    }
    decorators.push(ApiOperation({ ...options, ...extensions }));
    return applyDecorators(...decorators);
};
var ApiState;
(function (ApiState) {
    ApiState["Stable"] = "Stable";
    ApiState["Alpha"] = "Alpha";
    ApiState["Beta"] = "Beta";
    ApiState["Internal"] = "Internal";
    ApiState["Deprecated"] = "Deprecated";
})(ApiState || (ApiState = {}));
export class HistoryBuilder {
    hasDeprecated = false;
    items = [];
    static v3() {
        return new HistoryBuilder().added('v3.0.0');
    }
    static v4() {
        return new HistoryBuilder().added('v4.0.0');
    }
    added(version, description) {
        return this.push({ version, state: 'Added', description });
    }
    updated(version, description) {
        return this.push({ version, state: 'Updated', description });
    }
    alpha(version) {
        return this.push({ version, state: ApiState.Alpha });
    }
    beta(version) {
        return this.push({ version, state: ApiState.Beta });
    }
    internal(version) {
        return this.push({ version, state: ApiState.Internal });
    }
    stable(version) {
        return this.push({ version, state: ApiState.Stable });
    }
    deprecated(version, options) {
        const { replacementId } = options || {};
        this.hasDeprecated = true;
        return this.push({ version, state: ApiState.Deprecated, replacementId });
    }
    v3PatchMigration() {
        return this.push({
            version: 'v3.0.0',
            state: 'Updated',
            description: 'This endpoint now also supports PATCH, in addition to PUT. PATCH will become the default in v4, and then PUT will be dropped in v5. Please migrate accordingly.',
        });
    }
    isDeprecated() {
        return this.hasDeprecated;
    }
    getExtensions() {
        const extensions = {};
        if (this.items.length > 0) {
            extensions[ApiCustomExtension.History] = this.items;
        }
        for (const item of this.items.toReversed()) {
            if (item.state === 'Added' || item.state === 'Updated') {
                continue;
            }
            extensions[ApiCustomExtension.State] = item.state;
            break;
        }
        return extensions;
    }
    push(item) {
        if (!item.version.startsWith('v')) {
            throw new Error(`Version string must start with 'v': received '${JSON.stringify(item)}'`);
        }
        this.items.push(item);
        return this;
    }
}
export const extraModels = [];
export const ExtraModel = () => {
    return (object) => {
        extraModels.push(object);
    };
};
//# sourceMappingURL=decorators.js.map
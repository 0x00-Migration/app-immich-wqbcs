var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PluginRepository_1;
import { newPlugin } from '@extism/extism';
import { Injectable } from '@nestjs/common';
import { createPool } from 'generic-pool';
import { jsonArrayFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { PluginMethodSearchDto, PluginSearchDto } from "../dtos/plugin.dto.js";
import { LogLevel } from "../enum.js";
import { LoggingRepository } from "./logging.repository.js";
const levels = {
    [LogLevel.Verbose]: 'trace',
    [LogLevel.Debug]: 'debug',
    [LogLevel.Log]: 'info',
    [LogLevel.Warn]: 'warn',
    [LogLevel.Error]: 'error',
    [LogLevel.Fatal]: 'error',
};
const asExtismLogLevel = (logLevel) => levels[logLevel] || 'info';
let PluginRepository = PluginRepository_1 = class PluginRepository {
    db;
    logger;
    pluginMap = new Map();
    constructor(db, logger) {
        this.db = db;
        this.logger = logger;
        this.logger.setContext(PluginRepository_1.name);
    }
    getForLoad() {
        return this.db
            .selectFrom('plugin')
            .select((eb) => [
            'plugin.id',
            'plugin.name',
            'plugin.version',
            'plugin.wasmBytes',
            jsonArrayFrom(eb
                .selectFrom('plugin_method')
                .whereRef('plugin_method.pluginId', '=', 'plugin.id')
                .select(['plugin_method.name', 'plugin_method.hostFunctions'])).as('methods'),
        ])
            .where('enabled', '=', true)
            .execute();
    }
    queryBuilder() {
        return this.db.selectFrom('plugin').select((eb) => [
            'plugin.id',
            'plugin.name',
            'plugin.title',
            'plugin.description',
            'plugin.author',
            'plugin.version',
            'plugin.createdAt',
            'plugin.updatedAt',
            'plugin.templates',
            jsonArrayFrom(eb
                .selectFrom('plugin_method')
                .select([...columns.pluginMethod, 'plugin.name as pluginName'])
                .whereRef('plugin_method.pluginId', '=', 'plugin.id')).as('methods'),
        ]);
    }
    search(dto = {}) {
        return this.queryBuilder()
            .$if(!!dto.id, (qb) => qb.where('plugin.id', '=', dto.id))
            .$if(!!dto.name, (qb) => qb.where('plugin.name', '=', dto.name))
            .$if(!!dto.title, (qb) => qb.where('plugin.title', '=', dto.title))
            .$if(!!dto.description, (qb) => qb.where('plugin.description', '=', dto.description))
            .$if(!!dto.version, (qb) => qb.where('plugin.version', '=', dto.version))
            .orderBy('plugin.name')
            .execute();
    }
    getByHash(hash) {
        return this.queryBuilder().where('plugin.sha256hash', '=', hash).executeTakeFirst();
    }
    getByName(name) {
        return this.queryBuilder().where('plugin.name', '=', name).executeTakeFirst();
    }
    get(id) {
        return this.queryBuilder().where('plugin.id', '=', id).executeTakeFirst();
    }
    getForValidation() {
        return this.db
            .selectFrom('plugin_method')
            .innerJoin('plugin', 'plugin_method.pluginId', 'plugin.id')
            .select(['plugin_method.id', 'plugin_method.name', 'plugin.name as pluginName', 'plugin_method.types'])
            .execute();
    }
    searchMethods(dto = {}) {
        return this.db
            .selectFrom('plugin_method')
            .innerJoin('plugin', 'plugin.id', 'plugin_method.pluginId')
            .select(['plugin.name as pluginName', 'plugin_method.pluginId', 'plugin_method.id', ...columns.pluginMethod])
            .$if(!!dto.id, (qb) => qb.where('plugin_method.id', '=', dto.id))
            .$if(!!dto.name, (qb) => qb.where('plugin_method.name', '=', dto.name))
            .$if(!!dto.title, (qb) => qb.where('plugin_method.title', '=', dto.title))
            .$if(!!dto.type, (qb) => qb.where('plugin_method.types', '@>', [dto.type]))
            .$if(!!dto.description, (qb) => qb.where('plugin_method.description', '=', dto.description))
            .$if(!!dto.pluginVersion, (qb) => qb.where('plugin.version', '=', dto.pluginVersion))
            .$if(!!dto.pluginName, (qb) => qb.where('plugin.name', '=', dto.pluginName))
            .orderBy('plugin_method.name')
            .execute();
    }
    async upsert(dto, initialMethods) {
        return this.db.transaction().execute(async (tx) => {
            const plugin = await tx
                .insertInto('plugin')
                .values(dto)
                .onConflict((oc) => oc.columns(['name', 'version']).doUpdateSet((eb) => ({
                title: eb.ref('excluded.title'),
                description: eb.ref('excluded.description'),
                author: eb.ref('excluded.author'),
                version: eb.ref('excluded.version'),
                wasmBytes: eb.ref('excluded.wasmBytes'),
                templates: eb.ref('excluded.templates'),
                sha256hash: eb.ref('excluded.sha256hash'),
            })))
                .returning(['id', 'name'])
                .executeTakeFirstOrThrow();
            if (initialMethods.length > 0) {
                await tx
                    .deleteFrom('plugin_method')
                    .where('plugin_method.pluginId', '=', plugin.id)
                    .where('name', 'not in', initialMethods.map((method) => method.name))
                    .execute();
            }
            const methods = initialMethods.length > 0
                ? await tx
                    .insertInto('plugin_method')
                    .values(initialMethods.map((method) => ({ ...method, pluginId: plugin.id })))
                    .onConflict((oc) => oc.columns(['pluginId', 'name']).doUpdateSet(({ ref }) => ({
                    pluginId: ref('excluded.pluginId'),
                    name: ref('excluded.name'),
                    title: ref('excluded.title'),
                    description: ref('excluded.description'),
                    types: ref('excluded.types'),
                    hostFunctions: ref('excluded.hostFunctions'),
                    allowedHosts: ref('excluded.allowedHosts'),
                    uiHints: ref('excluded.uiHints'),
                    schema: ref('excluded.schema'),
                })))
                    .returningAll()
                    .execute()
                : [];
            return { ...plugin, methods };
        });
    }
    async load({ key, label, wasmBytes }, { runInWorker, functions }) {
        const data = new Uint8Array(wasmBytes.buffer, wasmBytes.byteOffset, wasmBytes.byteLength);
        const logger = LoggingRepository.create(`Plugin:${label}`);
        const pool = createPool({
            create: () => newPlugin({ wasm: [{ data }] }, {
                useWasi: true,
                runInWorker,
                functions: {
                    'extism:host/user': functions ?? {},
                },
                logger: {
                    trace: (message) => logger.verbose(message),
                    info: (message) => logger.log(message),
                    debug: (message) => logger.debug(message),
                    warn: (message) => logger.warn(message),
                    error: (message) => logger.error(message),
                },
                logLevel: asExtismLogLevel(logger.getLogLevel()),
                enableWasiOutput: true,
            }),
            destroy: (plugin) => plugin.close(),
        }, { min: 1, max: 5 });
        try {
            await pool.ready();
            this.pluginMap.set(key, { pool, label });
        }
        catch (error) {
            throw new Error(`Unable to instantiate plugin: ${key}`, { cause: error });
        }
    }
    async callMethod({ pluginKey, methodName }, input, context) {
        const item = this.pluginMap.get(pluginKey);
        if (!item) {
            throw new Error(`No loaded plugin found for ${pluginKey}`);
        }
        const { pool, label } = item;
        try {
            const plugin = await pool.acquire();
            try {
                const result = await plugin.call(methodName, JSON.stringify(input), context);
                return (result ? result.json() : result);
            }
            finally {
                await pool.release(plugin);
            }
        }
        catch (error) {
            throw new Error(`Plugin method call failed: ${label}#${methodName}`, { cause: error });
        }
    }
};
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PluginRepository.prototype, "getForLoad", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PluginSearchDto]),
    __metadata("design:returntype", void 0)
], PluginRepository.prototype, "search", null);
__decorate([
    GenerateSql({ params: [DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Buffer]),
    __metadata("design:returntype", void 0)
], PluginRepository.prototype, "getByHash", null);
__decorate([
    GenerateSql({ params: [DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PluginRepository.prototype, "getByName", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PluginRepository.prototype, "get", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PluginRepository.prototype, "getForValidation", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PluginMethodSearchDto]),
    __metadata("design:returntype", void 0)
], PluginRepository.prototype, "searchMethods", null);
PluginRepository = PluginRepository_1 = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function, LoggingRepository])
], PluginRepository);
export { PluginRepository };
//# sourceMappingURL=plugin.repository.js.map
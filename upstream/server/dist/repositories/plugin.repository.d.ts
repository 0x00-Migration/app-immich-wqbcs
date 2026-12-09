import { CallContext } from '@extism/extism';
import type { Insertable, Kysely } from 'kysely';
import { PluginMethodSearchDto, PluginSearchDto } from "../dtos/plugin.dto.js";
import { WorkflowType } from "../enum.js";
import { LoggingRepository } from "./logging.repository.js";
import { DB } from "../schema/index.js";
import { PluginMethodTable } from "../schema/tables/plugin-method.table.js";
import { PluginTable } from "../schema/tables/plugin.table.js";
type PluginMethod = {
    pluginKey: string;
    methodName: string;
};
type PluginLoad = {
    key: string;
    label: string;
    wasmBytes: Buffer;
};
export type PluginHostFunction = (callContext: CallContext, input: bigint) => Promise<bigint> | bigint;
export type PluginLoadOptions = {
    runInWorker?: boolean;
    functions?: Record<string, PluginHostFunction>;
};
export type PluginMethodSearchResponse = {
    id: string;
    name: string;
    pluginName: string;
    types: WorkflowType[];
};
export declare class PluginRepository {
    private db;
    private logger;
    private pluginMap;
    constructor(db: Kysely<DB>, logger: LoggingRepository);
    getForLoad(): Promise<{
        id: string;
        name: string;
        version: string;
        wasmBytes: Buffer<ArrayBufferLike>;
        methods: {
            name: string;
            hostFunctions: boolean;
        }[];
    }[]>;
    private queryBuilder;
    search(dto?: PluginSearchDto): Promise<{
        id: string;
        title: string;
        description: string;
        createdAt: Date;
        name: string;
        version: string;
        author: string;
        updatedAt: Date;
        templates: import("../dtos/plugin.dto.js").PluginTemplate[];
        methods: {
            title: string;
            description: string;
            types: WorkflowType[];
            name: string;
            uiHints: string[];
            schema: import("../dtos/json-schema.dto.js").JsonSchemaDto | null;
            hostFunctions: boolean;
            allowedHosts: string[];
            pluginName: string;
        }[];
    }[]>;
    getByHash(hash: Buffer): Promise<{
        id: string;
        title: string;
        description: string;
        createdAt: Date;
        name: string;
        version: string;
        author: string;
        updatedAt: Date;
        templates: import("../dtos/plugin.dto.js").PluginTemplate[];
        methods: {
            title: string;
            description: string;
            types: WorkflowType[];
            name: string;
            uiHints: string[];
            schema: import("../dtos/json-schema.dto.js").JsonSchemaDto | null;
            hostFunctions: boolean;
            allowedHosts: string[];
            pluginName: string;
        }[];
    } | undefined>;
    getByName(name: string): Promise<{
        id: string;
        title: string;
        description: string;
        createdAt: Date;
        name: string;
        version: string;
        author: string;
        updatedAt: Date;
        templates: import("../dtos/plugin.dto.js").PluginTemplate[];
        methods: {
            title: string;
            description: string;
            types: WorkflowType[];
            name: string;
            uiHints: string[];
            schema: import("../dtos/json-schema.dto.js").JsonSchemaDto | null;
            hostFunctions: boolean;
            allowedHosts: string[];
            pluginName: string;
        }[];
    } | undefined>;
    get(id: string): Promise<{
        id: string;
        title: string;
        description: string;
        createdAt: Date;
        name: string;
        version: string;
        author: string;
        updatedAt: Date;
        templates: import("../dtos/plugin.dto.js").PluginTemplate[];
        methods: {
            title: string;
            description: string;
            types: WorkflowType[];
            name: string;
            uiHints: string[];
            schema: import("../dtos/json-schema.dto.js").JsonSchemaDto | null;
            hostFunctions: boolean;
            allowedHosts: string[];
            pluginName: string;
        }[];
    } | undefined>;
    getForValidation(): Promise<PluginMethodSearchResponse[]>;
    searchMethods(dto?: PluginMethodSearchDto): Promise<{
        id: string;
        title: string;
        description: string;
        types: WorkflowType[];
        name: string;
        uiHints: string[];
        schema: import("../dtos/json-schema.dto.js").JsonSchemaDto | null;
        hostFunctions: boolean;
        pluginId: string;
        allowedHosts: string[];
        pluginName: string;
    }[]>;
    upsert(dto: Insertable<PluginTable>, initialMethods: Omit<Insertable<PluginMethodTable>, 'pluginId'>[]): Promise<{
        methods: {
            id: string;
            title: string;
            description: string;
            types: WorkflowType[];
            name: string;
            uiHints: string[];
            schema: import("../dtos/json-schema.dto.js").JsonSchemaDto | null;
            hostFunctions: boolean;
            pluginId: string;
            allowedHosts: string[];
        }[];
        id: string;
        name: string;
    }>;
    load({ key, label, wasmBytes }: PluginLoad, { runInWorker, functions }: PluginLoadOptions): Promise<void>;
    callMethod<T>({ pluginKey, methodName }: PluginMethod, input: unknown, context?: unknown): Promise<T>;
}
export {};

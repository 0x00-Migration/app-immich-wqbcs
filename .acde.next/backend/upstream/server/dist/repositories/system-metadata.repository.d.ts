import type { Kysely } from 'kysely';
import { DB } from "../schema/index.js";
import type { SystemMetadata } from "../types.js";
export declare class SystemMetadataRepository {
    private db;
    constructor(db: Kysely<DB>);
    get<T extends keyof SystemMetadata>(key: T): Promise<SystemMetadata[T] | null>;
    set<T extends keyof SystemMetadata>(key: T, value: SystemMetadata[T]): Promise<void>;
    delete<T extends keyof SystemMetadata>(key: T): Promise<void>;
    readFile(filename: string): Promise<string>;
}

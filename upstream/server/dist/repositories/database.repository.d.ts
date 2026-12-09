import { Kysely } from 'kysely';
import { DatabaseExtension, DatabaseLock, VectorIndex } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
import "../schema/index.js";
import { DB } from "../schema/index.js";
import type { ExtensionVersion, VectorExtension } from "../types.js";
export declare let cachedVectorExtension: VectorExtension | undefined;
export declare function getVectorExtension(runner: Kysely<DB>): Promise<VectorExtension>;
export declare const probes: Record<VectorIndex, number>;
export declare class DatabaseRepository {
    private db;
    private logger;
    private configRepository;
    private readonly asyncLock;
    constructor(db: Kysely<DB>, logger: LoggingRepository, configRepository: ConfigRepository);
    shutdown(): Promise<void>;
    getVectorExtension(): Promise<VectorExtension>;
    getExtensionVersions(extensions: readonly DatabaseExtension[]): Promise<ExtensionVersion[]>;
    getExtensionVersionRange(extension: VectorExtension): string;
    getPostgresVersion(): Promise<string>;
    getPostgresVersionRange(): string;
    createExtension(extension: DatabaseExtension): Promise<void>;
    dropExtension(extension: DatabaseExtension): Promise<void>;
    updateVectorExtension(extension: VectorExtension, targetVersion?: string): Promise<void>;
    prewarm(index: VectorIndex): Promise<void>;
    reindexVectorsIfNeeded(names: VectorIndex[]): Promise<void>;
    private reindexVectors;
    vacuum({ analyze, table }?: {
        analyze?: boolean;
        table?: keyof DB;
    }): Promise<void>;
    reindex(table: keyof DB, { concurrently }?: {
        concurrently?: boolean | undefined;
    }): Promise<unknown>;
    private getDatabaseName;
    getMigrations(): Promise<{
        name: string;
        timestamp: string;
    }[]>;
    getSchemaDrift(): Promise<import("@immich/sql-tools").SchemaDiffResult>;
    getDimensionSize(table: string, column?: string): Promise<number>;
    setDimensionSize(dimSize: number): Promise<void>;
    deleteAllSearchEmbeddings(): Promise<void>;
    private targetListCount;
    private targetProbeCount;
    private getRowCount;
    runMigrations(): Promise<number>;
    migrateFilePaths(sourceFolder: string, targetFolder: string): Promise<void>;
    withLock<R>(lock: DatabaseLock, callback: () => Promise<R>): Promise<R>;
    tryLock(lock: DatabaseLock): Promise<boolean>;
    isBusy(lock: DatabaseLock): boolean;
    wait(lock: DatabaseLock): Promise<void>;
    private acquireLock;
    private acquireTryLock;
    private releaseLock;
    private createMigrator;
}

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
var DatabaseRepository_1;
import { schemaDiff, schemaFromCode, schemaFromDatabase } from '@immich/sql-tools';
import { Injectable } from '@nestjs/common';
import AsyncLock from 'async-lock';
import { Kysely, sql } from 'kysely';
import { FileMigrationProvider, Migrator } from 'kysely/migration';
import { InjectKysely } from 'nestjs-kysely';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { diff } from 'semver';
import z from 'zod';
import { EXTENSION_NAMES, POSTGRES_VERSION_RANGE, VECTORCHORD_LIST_SLACK_FACTOR, VECTORCHORD_VERSION_RANGE, VECTOR_EXTENSIONS, VECTOR_INDEX_TABLES, VECTOR_VERSION_RANGE, serverVersion, } from "../constants.js";
import { GenerateSql } from "../decorators.js";
import { DatabaseExtension, DatabaseLock, VectorIndex } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
import { immich_uuid_v7 } from "../schema/functions.js";
import "../schema/index.js";
import { vectorIndexQuery } from "../utils/database.js";
export let cachedVectorExtension;
export async function getVectorExtension(runner) {
    if (cachedVectorExtension) {
        return cachedVectorExtension;
    }
    cachedVectorExtension = new ConfigRepository().getEnv().database.vectorExtension;
    if (cachedVectorExtension) {
        return cachedVectorExtension;
    }
    const query = `SELECT name FROM pg_available_extensions WHERE name IN (${VECTOR_EXTENSIONS.map((ext) => `'${ext}'`).join(', ')})`;
    const { rows: availableExtensions } = await sql.raw(query).execute(runner);
    const extensionNames = new Set(availableExtensions.map((row) => row.name));
    cachedVectorExtension = VECTOR_EXTENSIONS.find((ext) => extensionNames.has(ext));
    if (!cachedVectorExtension) {
        throw new Error(`No vector extension found. Available extensions: ${VECTOR_EXTENSIONS.join(', ')}`);
    }
    return cachedVectorExtension;
}
export const probes = {
    [VectorIndex.Clip]: 1,
    [VectorIndex.Face]: 1,
};
let DatabaseRepository = DatabaseRepository_1 = class DatabaseRepository {
    db;
    logger;
    configRepository;
    asyncLock = new AsyncLock();
    constructor(db, logger, configRepository) {
        this.db = db;
        this.logger = logger;
        this.configRepository = configRepository;
        this.logger.setContext(DatabaseRepository_1.name);
    }
    async shutdown() {
        await this.db.destroy();
    }
    getVectorExtension() {
        return getVectorExtension(this.db);
    }
    async getExtensionVersions(extensions) {
        const { rows } = await sql `
      SELECT name, default_version as "availableVersion", installed_version as "installedVersion"
      FROM pg_available_extensions
      WHERE name in (${sql.join(extensions)})
    `.execute(this.db);
        return rows;
    }
    getExtensionVersionRange(extension) {
        switch (extension) {
            case DatabaseExtension.VectorChord: {
                return VECTORCHORD_VERSION_RANGE;
            }
            case DatabaseExtension.Vector: {
                return VECTOR_VERSION_RANGE;
            }
            default: {
                throw new Error(`Unsupported vector extension: '${extension}'`);
            }
        }
    }
    async getPostgresVersion() {
        const { rows } = await sql `SHOW server_version`.execute(this.db);
        return rows[0].server_version;
    }
    getPostgresVersionRange() {
        return POSTGRES_VERSION_RANGE;
    }
    async createExtension(extension) {
        this.logger.log(`Creating ${EXTENSION_NAMES[extension]} extension`);
        await sql `CREATE EXTENSION IF NOT EXISTS ${sql.raw(extension)} CASCADE`.execute(this.db);
        if (extension !== DatabaseExtension.VectorChord) {
            return;
        }
        const dbName = sql.id(await this.getDatabaseName());
        await sql `ALTER DATABASE ${dbName} SET vchordrq.probes = 1`.execute(this.db);
        await sql `SET vchordrq.probes = 1`.execute(this.db);
    }
    async dropExtension(extension) {
        this.logger.log(`Dropping ${EXTENSION_NAMES[extension]} extension`);
        await sql `DROP EXTENSION IF EXISTS ${sql.raw(extension)}`.execute(this.db);
    }
    async updateVectorExtension(extension, targetVersion) {
        const [{ availableVersion, installedVersion }] = await this.getExtensionVersions([extension]);
        if (!installedVersion) {
            throw new Error(`${EXTENSION_NAMES[extension]} extension is not installed`);
        }
        if (!availableVersion) {
            throw new Error(`No available version for ${EXTENSION_NAMES[extension]} extension`);
        }
        targetVersion ??= availableVersion;
        if (!diff(installedVersion, targetVersion)) {
            return;
        }
        await Promise.all([
            this.db.schema.dropIndex(VectorIndex.Clip).ifExists().execute(),
            this.db.schema.dropIndex(VectorIndex.Face).ifExists().execute(),
        ]);
        await sql `ALTER EXTENSION ${sql.raw(extension)} UPDATE TO ${sql.lit(targetVersion)}`.execute(this.db);
        await Promise.all([this.reindexVectors(VectorIndex.Clip), this.reindexVectors(VectorIndex.Face)]);
    }
    async prewarm(index) {
        const vectorExtension = await getVectorExtension(this.db);
        if (vectorExtension !== DatabaseExtension.VectorChord) {
            return;
        }
        this.logger.debug(`Prewarming ${index}`);
        await sql `SELECT vchordrq_prewarm(${index})`.execute(this.db);
    }
    async reindexVectorsIfNeeded(names) {
        const { rows } = await sql `SELECT indexdef, indexname FROM pg_indexes WHERE indexname = ANY(ARRAY[${sql.join(names)}])`.execute(this.db);
        const vectorExtension = await getVectorExtension(this.db);
        const promises = [];
        for (const indexName of names) {
            const row = rows.find((index) => index.indexname === indexName);
            const table = VECTOR_INDEX_TABLES[indexName];
            if (!row) {
                promises.push(this.reindexVectors(indexName));
                continue;
            }
            switch (vectorExtension) {
                case DatabaseExtension.Vector: {
                    if (!row.indexdef.toLowerCase().includes('using hnsw')) {
                        promises.push(this.reindexVectors(indexName));
                    }
                    break;
                }
                case DatabaseExtension.VectorChord: {
                    const matches = row.indexdef.match(/(?<=lists = \[)\d+/g);
                    const lists = matches && matches.length > 0 ? Number(matches[0]) : 1;
                    promises.push(this.getRowCount(table).then((count) => {
                        const targetLists = this.targetListCount(count);
                        this.logger.log(`targetLists=${targetLists}, current=${lists} for ${indexName} of ${count} rows`);
                        if (!row.indexdef.toLowerCase().includes('using vchordrq') ||
                            (lists !== targetLists && lists !== this.targetListCount(count * VECTORCHORD_LIST_SLACK_FACTOR))) {
                            probes[indexName] = this.targetProbeCount(targetLists);
                            return this.reindexVectors(indexName, { lists: targetLists });
                        }
                        probes[indexName] = this.targetProbeCount(lists);
                    }));
                    break;
                }
            }
        }
        if (promises.length > 0) {
            await Promise.all(promises);
        }
    }
    async reindexVectors(indexName, { lists } = {}) {
        this.logger.log(`Reindexing ${indexName} (This may take a while, do not restart)`);
        const table = VECTOR_INDEX_TABLES[indexName];
        const vectorExtension = await getVectorExtension(this.db);
        const { rows } = await sql `SELECT column_name as "columnName" FROM information_schema.columns WHERE table_name = ${table}`.execute(this.db);
        if (rows.length === 0) {
            this.logger.warn(`Table ${table} does not exist, skipping reindexing. This is only normal if this is a new Immich instance.`);
            return;
        }
        const dimSize = await this.getDimensionSize(table);
        lists ||= this.targetListCount(await this.getRowCount(table));
        await this.db.transaction().execute(async (tx) => {
            await sql `DROP INDEX IF EXISTS ${sql.raw(indexName)}`.execute(tx);
            if (table === 'smart_search') {
                await sql `ALTER TABLE ${sql.raw(table)} DROP CONSTRAINT IF EXISTS dim_size_constraint`.execute(tx);
            }
            if (rows.every((row) => row.columnName !== 'embedding')) {
                this.logger.warn(`Column 'embedding' does not exist in table '${table}', truncating and adding column.`);
                await sql `TRUNCATE TABLE ${sql.raw(table)}`.execute(tx);
                await sql `ALTER TABLE ${sql.raw(table)} ADD COLUMN embedding real[] NOT NULL`.execute(tx);
            }
            await sql `ALTER TABLE ${sql.raw(table)} ALTER COLUMN embedding SET DATA TYPE real[]`.execute(tx);
            await sql `
        ALTER TABLE ${sql.raw(table)}
        ALTER COLUMN embedding
        SET DATA TYPE vector(${sql.raw(String(dimSize))})
      `.execute(tx);
            await sql.raw(vectorIndexQuery({ vectorExtension, table, indexName, lists })).execute(tx);
        });
        this.logger.log(`Reindexed ${indexName}`);
        void this.vacuum({ table }).catch((error) => this.logger.warn(`Failed to vacuum ${table}: ${error}`));
    }
    async vacuum({ analyze = false, table } = {}) {
        try {
            await sql `VACUUM ${sql.raw(analyze ? 'ANALYZE' : '')} ${sql.raw(table ?? '')}`.execute(this.db);
        }
        catch (error) {
            this.logger.warn(`Failed to vacuum ${table || 'database'}: ${error}`);
            this.logger.warn('If using Docker, consider increasing shm_size for the database.');
        }
    }
    reindex(table, { concurrently = false } = {}) {
        return sql `REINDEX TABLE ${sql.raw(concurrently ? 'CONCURRENTLY' : '')} ${sql.raw(table)}`.execute(this.db);
    }
    async getDatabaseName() {
        const { rows } = await sql `SELECT current_database() as db`.execute(this.db);
        return rows[0].db;
    }
    getMigrations() {
        return this.db.selectFrom('kysely_migrations').select(['name', 'timestamp']).orderBy('name', 'asc').execute();
    }
    async getSchemaDrift() {
        const source = schemaFromCode({
            overrides: true,
            namingStrategy: 'default',
            uuidFunction: (version) => (version === 7 ? `${immich_uuid_v7.name}()` : 'uuid_generate_v4()'),
        });
        const { database } = this.configRepository.getEnv();
        const target = await schemaFromDatabase({ connection: database.config });
        const drift = schemaDiff(source, target, {
            tables: { ignoreExtra: true },
            constraints: { ignoreExtra: false },
            indexes: { ignoreExtra: true },
            triggers: { ignoreExtra: true },
            columns: { ignoreExtra: true },
            functions: { ignoreExtra: false },
            parameters: { ignoreExtra: true },
            extensions: { ignoreExtra: true },
            ignorePrefixes: ['futo_backups_'],
        });
        return drift;
    }
    async getDimensionSize(table, column = 'embedding') {
        const { rows } = await sql `
      SELECT atttypmod as dimsize
      FROM pg_attribute f
        JOIN pg_class c ON c.oid = f.attrelid
      WHERE c.relkind = 'r'::char
        AND f.attnum > 0
        AND c.relname = ${table}::text
        AND f.attname = ${column}::text
    `.execute(this.db);
        const dimSize = rows[0]?.dimsize;
        if (!z
            .int()
            .min(1)
            .max(2 ** 16)
            .safeParse(dimSize).success) {
            this.logger.warn(`Could not retrieve dimension size of column '${column}' in table '${table}', assuming 512`);
            return 512;
        }
        return dimSize;
    }
    async setDimensionSize(dimSize) {
        if (!z
            .int()
            .min(1)
            .max(2 ** 16)
            .safeParse(dimSize).success) {
            throw new Error(`Invalid CLIP dimension size: ${dimSize}`);
        }
        await this.db.transaction().execute(async (trx) => {
            await sql `delete from ${sql.table('smart_search')}`.execute(trx);
            await trx.schema.alterTable('smart_search').dropConstraint('dim_size_constraint').ifExists().execute();
            await sql `alter table ${sql.table('smart_search')} add constraint dim_size_constraint check (array_length(embedding::real[], 1) = ${sql.lit(dimSize)})`.execute(trx);
        });
        const vectorExtension = await this.getVectorExtension();
        await this.db.transaction().execute(async (trx) => {
            await sql `drop index if exists clip_index`.execute(trx);
            await trx.schema
                .alterTable('smart_search')
                .alterColumn('embedding', (col) => col.setDataType(sql.raw(`vector(${dimSize})`)))
                .execute();
            await sql
                .raw(vectorIndexQuery({ vectorExtension, table: 'smart_search', indexName: VectorIndex.Clip }))
                .execute(trx);
            await trx.schema.alterTable('smart_search').dropConstraint('dim_size_constraint').ifExists().execute();
        });
        probes[VectorIndex.Clip] = 1;
        await sql `vacuum analyze ${sql.table('smart_search')}`.execute(this.db);
    }
    async deleteAllSearchEmbeddings() {
        await sql `truncate ${sql.table('smart_search')}`.execute(this.db);
    }
    targetListCount(count) {
        if (count < 128_000) {
            return 1;
        }
        return count < 2_048_000 ? 1 << (32 - Math.clz32(count / 1000)) : 1 << (33 - Math.clz32(Math.sqrt(count)));
    }
    targetProbeCount(lists) {
        return Math.ceil(lists / 8);
    }
    async getRowCount(table) {
        const { count } = await this.db
            .selectFrom(this.db.dynamic.table(table).as('t'))
            .select((eb) => eb.fn.countAll().as('count'))
            .executeTakeFirstOrThrow();
        return count;
    }
    async runMigrations() {
        this.logger.log('Running migrations');
        const migrator = this.createMigrator();
        const { error, results = [] } = await migrator.migrateToLatest();
        for (const result of results) {
            if (result.status === 'Success') {
                this.logger.log(`Migration "${result.migrationName}" succeeded`);
            }
            else if (result.status === 'Error') {
                this.logger.warn(`Migration "${result.migrationName}" failed`);
            }
        }
        if (error) {
            this.logger.error(`Migrations failed: ${error}`);
            const missing = error instanceof Error ? error.message.match(/previously executed migration (.+) is missing/u) : null;
            if (missing) {
                throw new Error(`Migration "${missing[1]}" was already applied to this database but is not in this version of Immich (${serverVersion}). ` +
                    `This usually means the database was migrated by a newer version. Downgrades are not supported.`, { cause: error });
            }
            throw error;
        }
        this.logger.log('Finished running migrations');
        return results.length;
    }
    async migrateFilePaths(sourceFolder, targetFolder) {
        if (sourceFolder.endsWith('/')) {
            sourceFolder = sourceFolder.slice(0, -1);
        }
        if (targetFolder.endsWith('/')) {
            targetFolder = targetFolder.slice(0, -1);
        }
        const sourceRegex = '^' + sourceFolder.replaceAll(/[-[\]{}()*+?.,\\^$|#\s]/g, String.raw `\$&`);
        const source = sql.raw(`'${sourceRegex}'`);
        const target = sql.lit(targetFolder);
        await this.db.transaction().execute(async (tx) => {
            await tx
                .updateTable('asset')
                .set((eb) => ({
                originalPath: eb.fn('REGEXP_REPLACE', ['originalPath', source, target]),
            }))
                .execute();
            await tx
                .updateTable('asset_file')
                .set((eb) => ({ path: eb.fn('REGEXP_REPLACE', ['path', source, target]) }))
                .execute();
            await tx
                .updateTable('person')
                .set((eb) => ({ thumbnailPath: eb.fn('REGEXP_REPLACE', ['thumbnailPath', source, target]) }))
                .execute();
            await tx
                .updateTable('user')
                .set((eb) => ({ profileImagePath: eb.fn('REGEXP_REPLACE', ['profileImagePath', source, target]) }))
                .execute();
        });
    }
    async withLock(lock, callback) {
        let res;
        await this.asyncLock.acquire(DatabaseLock[lock], async () => {
            await this.db.connection().execute(async (connection) => {
                try {
                    await this.acquireLock(lock, connection);
                    res = await callback();
                }
                finally {
                    await this.releaseLock(lock, connection);
                }
            });
        });
        return res;
    }
    tryLock(lock) {
        return this.db.connection().execute(async (connection) => this.acquireTryLock(lock, connection));
    }
    isBusy(lock) {
        return this.asyncLock.isBusy(DatabaseLock[lock]);
    }
    async wait(lock) {
        await this.asyncLock.acquire(DatabaseLock[lock], () => { });
    }
    async acquireLock(lock, connection) {
        await sql `SELECT pg_advisory_lock(${lock})`.execute(connection);
    }
    async acquireTryLock(lock, connection) {
        const { rows } = await sql `SELECT pg_try_advisory_lock(${lock})`.execute(connection);
        return rows[0].pg_try_advisory_lock;
    }
    async releaseLock(lock, connection) {
        await sql `SELECT pg_advisory_unlock(${lock})`.execute(connection);
    }
    createMigrator() {
        return new Migrator({
            db: this.db,
            migrationLockTableName: 'kysely_migrations_lock',
            allowUnorderedMigrations: this.configRepository.isDev(),
            migrationTableName: 'kysely_migrations',
            provider: new FileMigrationProvider({
                fs: { readdir },
                path: { join },
                import: (filePath) => import(filePath),
                migrationFolder: join(import.meta.dirname, '..', 'schema/migrations'),
            }),
        });
    }
};
__decorate([
    GenerateSql({ params: [[DatabaseExtension.Vector]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], DatabaseRepository.prototype, "getExtensionVersions", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DatabaseRepository.prototype, "getPostgresVersion", null);
DatabaseRepository = DatabaseRepository_1 = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Kysely,
        LoggingRepository,
        ConfigRepository])
], DatabaseRepository);
export { DatabaseRepository };
//# sourceMappingURL=database.repository.js.map
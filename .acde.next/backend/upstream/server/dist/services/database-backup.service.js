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
import { BadRequestException, Injectable, Optional } from '@nestjs/common';
import { debounce } from 'lodash-es';
import { DateTime } from 'luxon';
import path, { basename } from 'node:path';
import { PassThrough, Readable, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { coerce, satisfies } from 'semver';
import { serverVersion } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { OnEvent, OnJob } from "../decorators.js";
import { CacheControl, DatabaseLock, ImmichWorker, JobName, JobStatus, QueueName, StorageFolder } from "../enum.js";
import { MaintenanceHealthRepository } from "../maintenance/maintenance-health.repository.js";
import { ConfigRepository } from "../repositories/config.repository.js";
import { CronRepository } from "../repositories/cron.repository.js";
import { DatabaseRepository } from "../repositories/database.repository.js";
import { JobRepository } from "../repositories/job.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { ProcessRepository } from "../repositories/process.repository.js";
import { StorageRepository } from "../repositories/storage.repository.js";
import { SystemMetadataRepository } from "../repositories/system-metadata.repository.js";
import { UserRepository } from "../repositories/user.repository.js";
import { getConfig } from "../utils/config.js";
import { UnsupportedPostgresError, findDatabaseBackupVersion, isFailedDatabaseBackupName, isValidDatabaseBackupName, isValidDatabaseRoutineBackupName, } from "../utils/database-backups.js";
import { handlePromiseError } from "../utils/misc.js";
let DatabaseBackupService = class DatabaseBackupService {
    logger;
    storageRepository;
    configRepository;
    systemMetadataRepository;
    processRepository;
    databaseRepository;
    userRepository;
    cronRepository;
    jobRepository;
    maintenanceHealthRepository;
    constructor(logger, storageRepository, configRepository, systemMetadataRepository, processRepository, databaseRepository, userRepository, cronRepository, jobRepository, maintenanceHealthRepository) {
        this.logger = logger;
        this.storageRepository = storageRepository;
        this.configRepository = configRepository;
        this.systemMetadataRepository = systemMetadataRepository;
        this.processRepository = processRepository;
        this.databaseRepository = databaseRepository;
        this.userRepository = userRepository;
        this.cronRepository = cronRepository;
        this.jobRepository = jobRepository;
        this.maintenanceHealthRepository = maintenanceHealthRepository;
        this.logger.setContext(this.constructor.name);
    }
    backupLock = false;
    async onConfigInit({ newConfig: { backup: { database }, }, }) {
        if (!this.cronRepository || !this.jobRepository) {
            return;
        }
        this.backupLock = await this.databaseRepository.tryLock(DatabaseLock.BackupDatabase);
        if (this.backupLock) {
            this.cronRepository.create({
                name: 'backupDatabase',
                expression: database.cronExpression,
                onTick: () => handlePromiseError(this.jobRepository.queue({ name: JobName.DatabaseBackup }), this.logger),
                start: database.enabled,
            });
        }
    }
    onConfigUpdate({ newConfig: { backup } }) {
        if (!this.cronRepository || !this.jobRepository || !this.backupLock) {
            return;
        }
        this.cronRepository.update({
            name: 'backupDatabase',
            expression: backup.database.cronExpression,
            start: backup.database.enabled,
        });
    }
    async handleBackupDatabase() {
        try {
            await this.createDatabaseBackup();
        }
        catch (error) {
            if (error instanceof UnsupportedPostgresError) {
                return JobStatus.Failed;
            }
            throw error;
        }
        await this.cleanupDatabaseBackups();
        return JobStatus.Success;
    }
    async buildPostgresLaunchArguments(bin, options = {}) {
        const { database: { config: databaseConfig }, } = this.configRepository.getEnv();
        const isUrlConnection = databaseConfig.connectionType === 'url';
        const databaseVersion = await this.databaseRepository.getPostgresVersion();
        const databaseSemver = coerce(databaseVersion);
        const databaseMajorVersion = databaseSemver?.major;
        const args = [];
        let databaseUsername;
        let databasePassword;
        if (isUrlConnection) {
            if (bin !== 'pg_dump') {
                args.push('--dbname');
            }
            let url = databaseConfig.url;
            if (URL.canParse(databaseConfig.url)) {
                const parsedUrl = new URL(databaseConfig.url);
                parsedUrl.searchParams.delete('uselibpqcompat');
                databaseUsername = parsedUrl.username || parsedUrl.searchParams.get('user');
                databasePassword = parsedUrl.password;
                url = parsedUrl.href;
            }
            databaseUsername ??= 'postgres';
            databasePassword ??= '';
            args.push(url);
        }
        else {
            databaseUsername = databaseConfig.username;
            databasePassword = databaseConfig.password;
            args.push('--username', databaseUsername, '--host', databaseConfig.host, '--port', databaseConfig.port.toString());
            switch (bin) {
                case 'pg_dump': {
                    break;
                }
                case 'pg_dumpall': {
                    args.push('--database');
                    break;
                }
                case 'psql': {
                    args.push('--dbname');
                    break;
                }
            }
            args.push(databaseConfig.database);
        }
        switch (bin) {
            case 'pg_dump':
            case 'pg_dumpall': {
                args.push('--clean', '--if-exists');
                break;
            }
            case 'psql': {
                if (options.singleTransaction) {
                    args.push('--single-transaction', '--set', 'ON_ERROR_STOP=on');
                }
                args.push('--echo-all', '--output=/dev/null');
                break;
            }
        }
        if (!databaseMajorVersion || !databaseSemver || !satisfies(databaseSemver, '>=14.0.0 <19.0.0')) {
            this.logger.error(`Database Restore Failure: Unsupported PostgreSQL version: ${databaseVersion}`);
            throw new UnsupportedPostgresError(databaseVersion);
        }
        return {
            bin: `/usr/lib/postgresql/${databaseMajorVersion}/bin/${bin}`,
            args,
            databaseUsername,
            databasePassword,
            databaseVersion,
            databaseMajorVersion,
        };
    }
    async createDatabaseBackup(filenamePrefix = '', signal) {
        this.logger.debug(`Database Backup Started`);
        const { bin, args, databasePassword, databaseVersion, databaseMajorVersion } = await this.buildPostgresLaunchArguments('pg_dump');
        this.logger.log(`Database Backup Starting. Database Version: ${databaseMajorVersion}`);
        const filename = `${filenamePrefix}immich-db-backup-${DateTime.now().toFormat("yyyyLLdd'T'HHmmss")}-v${serverVersion.toString()}-pg${databaseVersion.split(' ', 1)[0]}.sql.gz`;
        const backupFilePath = path.join(StorageCore.getBaseFolder(StorageFolder.Backups), filename);
        const temporaryFilePath = `${backupFilePath}.tmp`;
        const compression = await this.getCompressionCommand();
        let pgdump;
        let gzip;
        try {
            pgdump = this.processRepository.spawnDuplexStream(bin, args, {
                env: {
                    PATH: process.env.PATH,
                    PGPASSWORD: databasePassword,
                },
            });
            gzip = this.processRepository.spawnDuplexStream(compression.command, compression.args);
            const fileStream = this.storageRepository.createWriteStream(temporaryFilePath);
            await pipeline(pgdump, gzip, fileStream, { signal });
            await this.storageRepository.rename(temporaryFilePath, backupFilePath);
        }
        catch (error) {
            this.logger.error(`Database Backup Failure: ${error}`);
            pgdump?.destroy();
            gzip?.destroy();
            await this.storageRepository
                .unlink(temporaryFilePath)
                .catch((error) => this.logger.error(`Failed to delete failed backup file: ${error}`));
            throw error;
        }
        this.logger.log(`Database Backup Success`);
        return backupFilePath;
    }
    async getCompressionCommand() {
        if (await this.processRepository.isCommandAvailable('pigz')) {
            const processes = Math.min(Math.max(Math.floor(this.processRepository.availableParallelism() * 0.75), 1), 32);
            return { command: 'pigz', args: ['--rsyncable', '--processes', processes.toString()] };
        }
        return { command: 'gzip', args: ['--rsyncable'] };
    }
    async uploadBackup(file) {
        const backupsFolder = StorageCore.getBaseFolder(StorageFolder.Backups);
        const fn = basename(file.originalname);
        if (!isValidDatabaseBackupName(fn)) {
            throw new BadRequestException('Invalid backup name!');
        }
        const filePath = path.join(backupsFolder, `uploaded-${fn}`);
        await this.storageRepository.createOrOverwriteFile(filePath, file.buffer);
    }
    downloadBackup(fileName) {
        if (!isValidDatabaseBackupName(fileName)) {
            throw new BadRequestException('Invalid backup name!');
        }
        const filePath = path.join(StorageCore.getBaseFolder(StorageFolder.Backups), fileName);
        return {
            path: filePath,
            fileName,
            cacheControl: CacheControl.PrivateWithoutCache,
            contentType: fileName.endsWith('.gz') ? 'application/gzip' : 'application/sql',
        };
    }
    async listBackups() {
        const backupsFolder = StorageCore.getBaseFolder(StorageFolder.Backups);
        const files = await this.storageRepository.readdir(backupsFolder);
        const timezone = DateTime.local().zoneName;
        const validFiles = files
            .filter((fn) => isValidDatabaseBackupName(fn))
            .toSorted((a, b) => (a.startsWith('uploaded-') === b.startsWith('uploaded-') ? a.localeCompare(b) : 1))
            .toReversed();
        const backups = await Promise.all(validFiles.map(async (filename) => {
            const stats = await this.storageRepository.stat(path.join(backupsFolder, filename));
            return { filename, filesize: stats.size, timezone };
        }));
        return {
            backups,
        };
    }
    async deleteBackup(files) {
        const backupsFolder = StorageCore.getBaseFolder(StorageFolder.Backups);
        if (files.some((filename) => !isValidDatabaseBackupName(filename))) {
            throw new BadRequestException('Invalid backup name!');
        }
        await Promise.all(files.map((filename) => this.storageRepository.unlink(path.join(backupsFolder, filename))));
    }
    async cleanupDatabaseBackups() {
        this.logger.debug(`Database Backup Cleanup Started`);
        const { backup: { database: config }, } = await getConfig({
            configRepo: this.configRepository,
            metadataRepo: this.systemMetadataRepository,
            logger: this.logger,
        }, {
            withCache: false,
        });
        const backupsFolder = StorageCore.getBaseFolder(StorageFolder.Backups);
        const files = await this.storageRepository.readdir(backupsFolder);
        const backups = files
            .filter((filename) => isValidDatabaseRoutineBackupName(filename))
            .toSorted()
            .toReversed();
        const failedBackups = files.filter((filename) => isFailedDatabaseBackupName(filename));
        const toDelete = backups.slice(config.keepLastAmount);
        toDelete.push(...failedBackups);
        for (const file of toDelete) {
            await this.storageRepository.unlink(path.join(backupsFolder, file));
        }
        this.logger.debug(`Database Backup Cleanup Finished, deleted ${toDelete.length} backups`);
    }
    async restoreDatabaseBackup(filename, progressCb) {
        this.logger.debug(`Database Restore Started`);
        let isComplete = false;
        try {
            if (!isValidDatabaseBackupName(filename)) {
                throw new Error('Invalid backup file format!');
            }
            const backupFilePath = path.join(StorageCore.getBaseFolder(StorageFolder.Backups), filename);
            await this.storageRepository.stat(backupFilePath);
            let isPgClusterDump = false;
            const version = findDatabaseBackupVersion(filename);
            if (version && satisfies(version, '<= 2.4')) {
                isPgClusterDump = true;
            }
            const { bin, args, databaseUsername, databasePassword, databaseMajorVersion } = await this.buildPostgresLaunchArguments('psql', {
                singleTransaction: !isPgClusterDump,
            });
            progressCb?.('backup', 0.05);
            const restorePointFilePath = await this.createDatabaseBackup('restore-point-');
            this.logger.log(`Database Restore Starting. Database Version: ${databaseMajorVersion}`);
            let inputStream;
            if (backupFilePath.endsWith('.gz')) {
                const fileStream = this.storageRepository.createPlainReadStream(backupFilePath);
                const gunzip = this.storageRepository.createGunzip();
                fileStream.pipe(gunzip);
                inputStream = gunzip;
            }
            else {
                inputStream = this.storageRepository.createPlainReadStream(backupFilePath);
            }
            const sqlStream = Readable.from(sql(inputStream, databaseUsername, isPgClusterDump));
            const psql = this.processRepository.spawnDuplexStream(bin, args, {
                env: {
                    PATH: process.env.PATH,
                    PGPASSWORD: databasePassword,
                },
            });
            const [progressSource, progressSink] = createSqlProgressStreams((progress) => {
                if (isComplete) {
                    return;
                }
                this.logger.log(`Restore progress ~ ${(progress * 100).toFixed(2)}%`);
                progressCb?.('restore', progress);
            });
            await pipeline(sqlStream, createSqlOwnerTransformStream(databaseUsername), progressSource, psql, progressSink);
            try {
                progressCb?.('migrations', 0.9);
                await this.databaseRepository.runMigrations();
                const hasAdmin = await this.userRepository.hasAdmin();
                if (!hasAdmin) {
                    throw new Error('Server health check failed, no admin exists.');
                }
                await this.maintenanceHealthRepository.checkApiHealth();
            }
            catch (error) {
                progressCb?.('rollback', 0);
                const fileStream = this.storageRepository.createPlainReadStream(restorePointFilePath);
                const gunzip = this.storageRepository.createGunzip();
                fileStream.pipe(gunzip);
                inputStream = gunzip;
                const sqlStream = Readable.from(sqlRollback(inputStream, databaseUsername));
                const psql = this.processRepository.spawnDuplexStream(bin, args, {
                    env: {
                        PATH: process.env.PATH,
                        PGPASSWORD: databasePassword,
                    },
                });
                const [progressSource, progressSink] = createSqlProgressStreams((progress) => {
                    if (isComplete) {
                        return;
                    }
                    this.logger.log(`Rollback progress ~ ${(progress * 100).toFixed(2)}%`);
                    progressCb?.('rollback', progress);
                });
                await pipeline(sqlStream, progressSource, psql, progressSink);
                throw error;
            }
        }
        catch (error) {
            this.logger.error(`Database Restore Failure: ${error}`);
            throw error;
        }
        finally {
            isComplete = true;
        }
        this.logger.log(`Database Restore Success`);
    }
};
__decorate([
    OnEvent({ name: 'ConfigInit', workers: [ImmichWorker.Microservices] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DatabaseBackupService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DatabaseBackupService.prototype, "onConfigUpdate", null);
__decorate([
    OnJob({ name: JobName.DatabaseBackup, queue: QueueName.BackupDatabase }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DatabaseBackupService.prototype, "handleBackupDatabase", null);
DatabaseBackupService = __decorate([
    Injectable(),
    __param(7, Optional()),
    __param(8, Optional()),
    __param(9, Optional()),
    __metadata("design:paramtypes", [LoggingRepository,
        StorageRepository,
        ConfigRepository,
        SystemMetadataRepository,
        ProcessRepository,
        DatabaseRepository,
        UserRepository,
        CronRepository,
        JobRepository,
        MaintenanceHealthRepository])
], DatabaseBackupService);
export { DatabaseBackupService };
const SQL_DROP_CONNECTIONS = `
  -- drop all other database connections
  SELECT pg_terminate_backend(pid)
  FROM pg_stat_activity
  WHERE datname = current_database()
    AND pid <> pg_backend_pid();
`;
const SQL_RESET_SCHEMA = (username) => `
  -- re-create the default schema
  DROP SCHEMA public CASCADE;
  CREATE SCHEMA public;

  -- restore access to schema
  GRANT ALL ON SCHEMA public TO "${username}";
  GRANT ALL ON SCHEMA public TO public;
`;
async function* sql(inputStream, databaseUsername, isPgClusterDump) {
    yield SQL_DROP_CONNECTIONS;
    yield isPgClusterDump
        ?
            String.raw `
        \c postgres
      `
        : SQL_RESET_SCHEMA(databaseUsername);
    for await (const chunk of inputStream) {
        yield chunk;
    }
}
async function* sqlRollback(inputStream, databaseUsername) {
    yield SQL_DROP_CONNECTIONS;
    yield SQL_RESET_SCHEMA(databaseUsername);
    for await (const chunk of inputStream) {
        yield chunk;
    }
}
function createSqlProgressStreams(cb) {
    const STDIN_START_MARKER = new TextEncoder().encode('FROM stdin');
    const STDIN_END_MARKER = new TextEncoder().encode(String.raw `\.`);
    let isReadingStdin = false;
    let sequenceIdx = 0;
    let linesSent = 0;
    let linesProcessed = 0;
    const startedAt = +Date.now();
    const cbDebounced = debounce(() => {
        const progress = source.writableEnded
            ? Math.min(1, linesProcessed / linesSent)
            :
                Math.min(0.3, 0.1 + (Date.now() - startedAt) / 1e4);
        cb(progress);
    }, 100, {
        maxWait: 100,
    });
    let lastByte = -1;
    const source = new PassThrough({
        transform(chunk, _encoding, callback) {
            for (const byte of chunk) {
                if (!isReadingStdin && byte === 10 && lastByte !== 10) {
                    linesSent += 1;
                }
                lastByte = byte;
                const sequence = isReadingStdin ? STDIN_END_MARKER : STDIN_START_MARKER;
                if (sequence[sequenceIdx] === byte) {
                    sequenceIdx += 1;
                    if (sequence.length === sequenceIdx) {
                        sequenceIdx = 0;
                        isReadingStdin = !isReadingStdin;
                    }
                }
                else {
                    sequenceIdx = 0;
                }
            }
            cbDebounced();
            this.push(chunk);
            callback();
        },
    });
    const sink = new Writable({
        write(chunk, _encoding, callback) {
            for (const byte of chunk) {
                if (byte === 10) {
                    linesProcessed++;
                }
            }
            cbDebounced();
            callback();
        },
    });
    return [source, sink];
}
function createSqlOwnerTransformStream(databaseUsername) {
    const OWNER_MARKER_START = new TextEncoder().encode('OWNER TO ');
    const DATA_MARKER_START = new TextEncoder().encode('FROM stdin');
    const LINE_END = new TextEncoder().encode(';');
    const owner = new TextEncoder().encode(`"${databaseUsername}"`);
    let ownerSequenceIndex = 0;
    let replacingOwnerIndex = 0;
    let replacingOwner = false;
    let readingDataIndex = 0;
    let dataPart = false;
    return new PassThrough({
        transform(chunk, _encoding, callback) {
            let result = chunk;
            if (!dataPart) {
                for (let index = 0; index < result.length; index++) {
                    if (replacingOwner) {
                        if (result[index] === LINE_END[0]) {
                            result = Buffer.concat([result.slice(0, index), owner.slice(replacingOwnerIndex), result.slice(index)]);
                            replacingOwnerIndex = owner.length;
                        }
                        else {
                            result[index] = owner[replacingOwnerIndex];
                            replacingOwnerIndex++;
                        }
                    }
                    if (replacingOwnerIndex === owner.length) {
                        replacingOwner = false;
                    }
                    if (result[index] === OWNER_MARKER_START[ownerSequenceIndex]) {
                        ownerSequenceIndex++;
                    }
                    else {
                        ownerSequenceIndex = 0;
                    }
                    if (ownerSequenceIndex === OWNER_MARKER_START.length) {
                        ownerSequenceIndex = 0;
                        replacingOwner = true;
                        replacingOwnerIndex = 0;
                    }
                    if (result[index] === DATA_MARKER_START[readingDataIndex]) {
                        readingDataIndex++;
                    }
                    else {
                        readingDataIndex = 0;
                    }
                    if (readingDataIndex === DATA_MARKER_START.length) {
                        dataPart = true;
                        break;
                    }
                }
            }
            this.push(result);
            callback();
        },
    });
}
//# sourceMappingURL=database-backup.service.js.map
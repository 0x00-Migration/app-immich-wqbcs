import { DatabaseBackupListResponseDto } from "../dtos/database-backup.dto.js";
import { JobStatus } from "../enum.js";
import { MaintenanceHealthRepository } from "../maintenance/maintenance-health.repository.js";
import { ConfigRepository } from "../repositories/config.repository.js";
import { CronRepository } from "../repositories/cron.repository.js";
import { DatabaseRepository } from "../repositories/database.repository.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { JobRepository } from "../repositories/job.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { ProcessRepository } from "../repositories/process.repository.js";
import { StorageRepository } from "../repositories/storage.repository.js";
import { SystemMetadataRepository } from "../repositories/system-metadata.repository.js";
import { UserRepository } from "../repositories/user.repository.js";
import { ImmichFileResponse } from "../utils/file.js";
export declare class DatabaseBackupService {
    private readonly logger;
    private readonly storageRepository;
    private readonly configRepository;
    private readonly systemMetadataRepository;
    private readonly processRepository;
    private readonly databaseRepository;
    private readonly userRepository;
    private readonly cronRepository;
    private readonly jobRepository;
    private readonly maintenanceHealthRepository;
    constructor(logger: LoggingRepository, storageRepository: StorageRepository, configRepository: ConfigRepository, systemMetadataRepository: SystemMetadataRepository, processRepository: ProcessRepository, databaseRepository: DatabaseRepository, userRepository: UserRepository, cronRepository: CronRepository, jobRepository: JobRepository, maintenanceHealthRepository: MaintenanceHealthRepository);
    private backupLock;
    onConfigInit({ newConfig: { backup: { database }, }, }: ArgOf<'ConfigInit'>): Promise<void>;
    onConfigUpdate({ newConfig: { backup } }: ArgOf<'ConfigUpdate'>): void;
    handleBackupDatabase(): Promise<JobStatus>;
    buildPostgresLaunchArguments(bin: 'pg_dump' | 'pg_dumpall' | 'psql', options?: {
        singleTransaction?: boolean;
    }): Promise<{
        bin: string;
        args: string[];
        databaseUsername: string;
        databasePassword: string;
        databaseVersion: string;
        databaseMajorVersion?: number;
    }>;
    createDatabaseBackup(filenamePrefix?: string, signal?: AbortSignal): Promise<string>;
    private getCompressionCommand;
    uploadBackup(file: Express.Multer.File): Promise<void>;
    downloadBackup(fileName: string): ImmichFileResponse;
    listBackups(): Promise<DatabaseBackupListResponseDto>;
    deleteBackup(files: string[]): Promise<void>;
    cleanupDatabaseBackups(): Promise<void>;
    restoreDatabaseBackup(filename: string, progressCb?: (action: 'backup' | 'restore' | 'migrations' | 'rollback', progress: number) => void): Promise<void>;
}

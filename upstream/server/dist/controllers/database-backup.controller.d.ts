import type { NextFunction, Response } from 'express';
import { DatabaseBackupDeleteDto, DatabaseBackupListResponseDto } from "../dtos/database-backup.dto.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import type { LoginDetails } from "../services/auth.service.js";
import { DatabaseBackupService } from "../services/database-backup.service.js";
import { MaintenanceService } from "../services/maintenance.service.js";
import { FilenameParamDto } from "../validation.js";
export declare class DatabaseBackupController {
    private logger;
    private service;
    private maintenanceService;
    constructor(logger: LoggingRepository, service: DatabaseBackupService, maintenanceService: MaintenanceService);
    listDatabaseBackups(): Promise<DatabaseBackupListResponseDto>;
    downloadDatabaseBackup({ filename }: FilenameParamDto, res: Response, next: NextFunction): Promise<void>;
    deleteDatabaseBackup(dto: DatabaseBackupDeleteDto): Promise<void>;
    startDatabaseRestoreFlow(loginDetails: LoginDetails, res: Response): Promise<void>;
    uploadDatabaseBackup(file: Express.Multer.File): Promise<void>;
}

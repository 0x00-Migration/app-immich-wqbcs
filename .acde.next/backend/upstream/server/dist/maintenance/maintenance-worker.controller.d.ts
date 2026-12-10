import type { NextFunction, Request, Response } from 'express';
import { DatabaseBackupDeleteDto, DatabaseBackupListResponseDto } from "../dtos/database-backup.dto.js";
import { MaintenanceAuthDto, MaintenanceDetectInstallResponseDto, MaintenanceLoginDto, MaintenanceStatusResponseDto, SetMaintenanceModeDto } from "../dtos/maintenance.dto.js";
import { ServerConfigDto, ServerPingResponse, ServerVersionResponseDto } from "../dtos/server.dto.js";
import { MaintenanceWorkerService } from "./maintenance-worker.service.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import type { LoginDetails } from "../services/auth.service.js";
import { DatabaseBackupService } from "../services/database-backup.service.js";
import { FilenameParamDto } from "../validation.js";
export declare class MaintenanceWorkerController {
    private logger;
    private service;
    private databaseBackupService;
    constructor(logger: LoggingRepository, service: MaintenanceWorkerService, databaseBackupService: DatabaseBackupService);
    getServerConfig(): ServerConfigDto;
    pingServer(): ServerPingResponse;
    getServerVersion(): ServerVersionResponseDto;
    listDatabaseBackups(): Promise<DatabaseBackupListResponseDto>;
    downloadDatabaseBackup({ filename }: FilenameParamDto, res: Response, next: NextFunction): Promise<void>;
    deleteDatabaseBackup(dto: DatabaseBackupDeleteDto): Promise<void>;
    uploadDatabaseBackup(file: Express.Multer.File): Promise<void>;
    maintenanceStatus(request: Request): Promise<MaintenanceStatusResponseDto>;
    detectPriorInstall(): Promise<MaintenanceDetectInstallResponseDto>;
    maintenanceLogin(request: Request, dto: MaintenanceLoginDto, loginDetails: LoginDetails, res: Response): Promise<MaintenanceAuthDto>;
    setMaintenanceMode(dto: SetMaintenanceModeDto): void;
}

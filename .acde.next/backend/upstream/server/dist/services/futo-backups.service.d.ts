import { YuccaService as OrchestratorService } from '@futo-org/backups-orchestrator-api';
import type { ArgOf } from "../repositories/event.repository.js";
import { LibraryRepository } from "../repositories/library.repository.js";
import { DatabaseBackupService } from "./database-backup.service.js";
import { MaintenanceService } from "./maintenance.service.js";
import { SystemConfigService } from "./system-config.service.js";
export declare class FutoBackupsService {
    private readonly libraryRepository;
    private readonly databaseBackupService;
    private readonly systemConfigService;
    private readonly maintenanceService;
    private readonly orchestratorService;
    constructor(libraryRepository: LibraryRepository, databaseBackupService: DatabaseBackupService, systemConfigService: SystemConfigService, maintenanceService: MaintenanceService, orchestratorService: OrchestratorService);
    private updateSystemConfig;
    private updateLibraryConfig;
    private getImmichDatabaseDumpConfig;
    private configureImmichDatabaseDump;
    private enterMaintenanceRollback;
    onConfigInit({ newConfig }: ArgOf<'ConfigInit'>): void;
    onConfigUpdate({ newConfig }: ArgOf<'ConfigUpdate'>): void;
    onLibraryCreate(): void;
    onLibraryUpdate(): void;
    onLibraryDelete(): void;
}

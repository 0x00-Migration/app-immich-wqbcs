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
import { YuccaService as OrchestratorService } from '@futo-org/backups-orchestrator-api';
import { Injectable, Optional } from '@nestjs/common';
import { basename } from 'node:path';
import { StorageCore } from "../cores/storage.core.js";
import { OnEvent } from "../decorators.js";
import { ImmichWorker, MaintenanceAction, StorageFolder } from "../enum.js";
import { LibraryRepository } from "../repositories/library.repository.js";
import { DatabaseBackupService } from "./database-backup.service.js";
import { MaintenanceService } from "./maintenance.service.js";
import { SystemConfigService } from "./system-config.service.js";
import { getExternalDomain } from "../utils/misc.js";
let FutoBackupsService = class FutoBackupsService {
    libraryRepository;
    databaseBackupService;
    systemConfigService;
    maintenanceService;
    orchestratorService;
    constructor(libraryRepository, databaseBackupService, systemConfigService, maintenanceService, orchestratorService) {
        this.libraryRepository = libraryRepository;
        this.databaseBackupService = databaseBackupService;
        this.systemConfigService = systemConfigService;
        this.maintenanceService = maintenanceService;
        this.orchestratorService = orchestratorService;
    }
    updateSystemConfig({ server }) {
        this.orchestratorService.setExternalBaseUrl(getExternalDomain(server));
    }
    async updateLibraryConfig() {
        const libraries = await this.libraryRepository.getAll();
        this.orchestratorService.setImmichIntegration({
            dataPath: StorageCore.getMediaLocation(),
            dataFolders: Object.values(StorageFolder),
            libraries: libraries
                .filter((library) => !library.deletedAt)
                .map(({ id, name, importPaths, exclusionPatterns }) => ({ id, name, importPaths, exclusionPatterns })),
            hooks: {
                getImmichDatabaseDumpConfig: () => this.getImmichDatabaseDumpConfig(),
                configureImmichDatabaseDump: (databaseDump) => this.configureImmichDatabaseDump(databaseDump),
                enterMaintenanceRollback: (repositoryId, snapshotId) => this.enterMaintenanceRollback(repositoryId, snapshotId),
            },
        });
    }
    async getImmichDatabaseDumpConfig() {
        const { backup } = await this.systemConfigService.getAdminConfig();
        return { enabled: backup.database.enabled, keepLastAmount: backup.database.keepLastAmount };
    }
    async configureImmichDatabaseDump(databaseDump) {
        const config = await this.systemConfigService.getAdminConfig();
        await this.systemConfigService.updateAdminConfig({
            ...config,
            backup: { ...config.backup, database: { ...config.backup.database, ...databaseDump } },
        });
    }
    enterMaintenanceRollback(repositoryId, snapshotId) {
        return this.maintenanceService.startMaintenance({
            action: MaintenanceAction.Rollback,
            rollbackRepositoryId: repositoryId,
            rollbackSnapshotId: snapshotId,
        }, 'futo-backups-rollback');
    }
    onConfigInit({ newConfig }) {
        this.updateSystemConfig(newConfig);
        void this.updateLibraryConfig();
        this.orchestratorService.setDatabaseHooks({
            tagName: 'yucca.v1.immichBackupFileName',
            dump: (signal) => this.databaseBackupService.createDatabaseBackup('', signal),
            cleanup: () => this.databaseBackupService.cleanupDatabaseBackups(),
            restore: (fileName) => this.databaseBackupService.restoreDatabaseBackup(basename(fileName)),
        });
    }
    onConfigUpdate({ newConfig }) {
        this.updateSystemConfig(newConfig);
    }
    onLibraryCreate() {
        void this.updateLibraryConfig();
    }
    onLibraryUpdate() {
        void this.updateLibraryConfig();
    }
    onLibraryDelete() {
        void this.updateLibraryConfig();
    }
};
__decorate([
    OnEvent({ name: 'ConfigInit', workers: [ImmichWorker.Api] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FutoBackupsService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', workers: [ImmichWorker.Api], server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FutoBackupsService.prototype, "onConfigUpdate", null);
__decorate([
    OnEvent({ name: 'LibraryCreate', workers: [ImmichWorker.Api], server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FutoBackupsService.prototype, "onLibraryCreate", null);
__decorate([
    OnEvent({ name: 'LibraryUpdate', workers: [ImmichWorker.Api], server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FutoBackupsService.prototype, "onLibraryUpdate", null);
__decorate([
    OnEvent({ name: 'LibraryDelete', workers: [ImmichWorker.Api], server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FutoBackupsService.prototype, "onLibraryDelete", null);
FutoBackupsService = __decorate([
    Injectable(),
    __param(3, Optional()),
    __param(4, Optional()),
    __metadata("design:paramtypes", [LibraryRepository,
        DatabaseBackupService,
        SystemConfigService,
        MaintenanceService,
        OrchestratorService])
], FutoBackupsService);
export { FutoBackupsService };
//# sourceMappingURL=futo-backups.service.js.map
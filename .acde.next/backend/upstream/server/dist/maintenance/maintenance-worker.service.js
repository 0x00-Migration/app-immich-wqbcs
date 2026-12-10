var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { YuccaService } from '@futo-org/backups-orchestrator-api';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { parseCookie } from 'cookie';
import { jwtVerify } from 'jose';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { serverVersion } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { ServerVersionResponseDto } from "../dtos/server.dto.js";
import { DatabaseLock, ImmichCookie, MaintenanceAction, SystemMetadataKey } from "../enum.js";
import { MaintenanceHealthRepository } from "./maintenance-health.repository.js";
import { MaintenanceWebsocketRepository } from "./maintenance-websocket.repository.js";
import { AppRepository } from "../repositories/app.repository.js";
import { ConfigRepository } from "../repositories/config.repository.js";
import { DatabaseRepository } from "../repositories/database.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { ProcessRepository } from "../repositories/process.repository.js";
import { StorageRepository } from "../repositories/storage.repository.js";
import { SystemMetadataRepository } from "../repositories/system-metadata.repository.js";
import { DatabaseBackupService } from "../services/database-backup.service.js";
import { getConfig } from "../utils/config.js";
import { createMaintenanceLoginUrl, detectPriorInstall } from "../utils/maintenance.js";
import { getExternalDomain } from "../utils/misc.js";
import { detectMediaLocation } from "../utils/storage.js";
let MaintenanceWorkerService = class MaintenanceWorkerService {
    logger;
    appRepository;
    configRepository;
    systemMetadataRepository;
    maintenanceWebsocketRepository;
    maintenanceHealthRepository;
    storageRepository;
    processRepository;
    databaseRepository;
    databaseBackupService;
    moduleRef;
    #secret = null;
    #status = {
        active: true,
        action: MaintenanceAction.Start,
    };
    constructor(logger, appRepository, configRepository, systemMetadataRepository, maintenanceWebsocketRepository, maintenanceHealthRepository, storageRepository, processRepository, databaseRepository, databaseBackupService, moduleRef) {
        this.logger = logger;
        this.appRepository = appRepository;
        this.configRepository = configRepository;
        this.systemMetadataRepository = systemMetadataRepository;
        this.maintenanceWebsocketRepository = maintenanceWebsocketRepository;
        this.maintenanceHealthRepository = maintenanceHealthRepository;
        this.storageRepository = storageRepository;
        this.processRepository = processRepository;
        this.databaseRepository = databaseRepository;
        this.databaseBackupService = databaseBackupService;
        this.moduleRef = moduleRef;
        this.logger.setContext(this.constructor.name);
    }
    mock(status) {
        this.#secret = 'secret';
        this.#status = status;
    }
    async init() {
        const state = (await this.systemMetadataRepository.get(SystemMetadataKey.MaintenanceMode));
        this.#secret = state.secret;
        this.#status = {
            active: true,
            action: state.action?.action ?? MaintenanceAction.Start,
        };
        StorageCore.setMediaLocation(this.detectMediaLocation());
        this.maintenanceWebsocketRepository.setAuthFn(async (client) => this.authenticate(client.request.headers));
        this.maintenanceWebsocketRepository.setStatusUpdateFn((status) => (this.#status = status));
        await this.logSecret();
        this.moduleRef.get(YuccaService, { strict: false }).setDatabaseHooks({
            tagName: 'yucca.v1.immichBackupFileName',
            dump: (signal) => this.databaseBackupService.createDatabaseBackup('', signal),
            cleanup: () => this.databaseBackupService.cleanupDatabaseBackups(),
            restore: (fileName) => this.databaseBackupService.restoreDatabaseBackup(basename(fileName)),
        });
        if (state.action) {
            void this.runAction(state.action);
        }
    }
    get configRepos() {
        return {
            configRepo: this.configRepository,
            metadataRepo: this.systemMetadataRepository,
            logger: this.logger,
        };
    }
    getConfig(options) {
        return getConfig(this.configRepos, options);
    }
    getSystemConfig() {
        return {
            maintenanceMode: true,
        };
    }
    getVersion() {
        return ServerVersionResponseDto.fromSemVer(serverVersion);
    }
    ping() {
        return { res: 'pong' };
    }
    ssr(excludePaths) {
        const { resourcePaths } = this.configRepository.getEnv();
        let index = '';
        try {
            index = readFileSync(resourcePaths.web.indexHtml).toString();
        }
        catch {
            this.logger.warn(`Unable to open ${resourcePaths.web.indexHtml}, skipping SSR.`);
        }
        return (request, res, next) => {
            if (request.url.startsWith('/api') ||
                request.method.toLowerCase() !== 'get' ||
                excludePaths.some((item) => request.url.startsWith(item))) {
                return next();
            }
            const maintenancePath = '/maintenance';
            if (!request.url.startsWith(maintenancePath)) {
                const params = new URLSearchParams();
                params.set('continue', request.path);
                return res.redirect(`${maintenancePath}?${params}`);
            }
            res.status(200).type('text/html').header('Cache-Control', 'no-store').send(index);
        };
    }
    detectMediaLocation() {
        const envData = this.configRepository.getEnv();
        return detectMediaLocation(envData.storage.mediaLocation, (path) => this.storageRepository.existsSync(path));
    }
    get secret() {
        if (!this.#secret) {
            throw new Error('Secret is not initialised yet.');
        }
        return this.#secret;
    }
    get backupRepos() {
        return {
            logger: this.logger,
            storage: this.storageRepository,
            config: this.configRepository,
            process: this.processRepository,
            database: this.databaseRepository,
            health: this.maintenanceHealthRepository,
        };
    }
    getStatus() {
        return this.#status;
    }
    getPublicStatus() {
        const state = structuredClone(this.#status);
        if (state.error) {
            state.error = 'Something went wrong, see logs!';
        }
        return state;
    }
    setStatus(status) {
        this.#status = status;
        this.maintenanceWebsocketRepository.serverSend('MaintenanceStatus', status);
        this.maintenanceWebsocketRepository.clientSend('MaintenanceStatusV1', 'private', status);
        this.maintenanceWebsocketRepository.clientSend('MaintenanceStatusV1', 'public', this.getPublicStatus());
    }
    async logSecret() {
        const { server } = await this.getConfig({ withCache: true });
        const baseUrl = getExternalDomain(server);
        const url = await createMaintenanceLoginUrl(baseUrl, {
            username: 'immich-admin',
        }, this.secret);
        this.logger.log(`\n\n🚧 Immich is in maintenance mode, you can log in using the following URL:\n${url}\n`);
    }
    async authenticate(headers) {
        const jwtToken = parseCookie(headers.cookie || '')[ImmichCookie.MaintenanceToken];
        return this.login(jwtToken);
    }
    async status(potentiallyJwt) {
        try {
            await this.login(potentiallyJwt);
            return this.getStatus();
        }
        catch {
            return this.getPublicStatus();
        }
    }
    detectPriorInstall() {
        return detectPriorInstall(this.storageRepository);
    }
    async login(jwt) {
        if (!jwt) {
            throw new UnauthorizedException('Missing JWT Token');
        }
        try {
            const result = await jwtVerify(jwt, new TextEncoder().encode(this.secret));
            return result.payload;
        }
        catch {
            throw new UnauthorizedException('Invalid JWT Token');
        }
    }
    async setAction(action) {
        this.setStatus({
            active: true,
            action: action.action,
        });
        await this.runAction(action);
    }
    async runAction(action) {
        switch (action.action) {
            case MaintenanceAction.Start:
            case MaintenanceAction.SelectDatabaseRestore: {
                return;
            }
            case MaintenanceAction.End: {
                return this.endMaintenance();
            }
            case MaintenanceAction.RestoreDatabase: {
                return this.runRestoreDatabase(action);
            }
            case MaintenanceAction.Rollback: {
                return this.runRollback(action);
            }
        }
    }
    async runRestoreDatabase(action) {
        const isLock = await this.databaseRepository.tryLock(DatabaseLock.MaintenanceOperation);
        if (!isLock) {
            return;
        }
        this.logger.log(`Running maintenance action ${action.action}`);
        await this.systemMetadataRepository.set(SystemMetadataKey.MaintenanceMode, {
            isMaintenanceMode: true,
            secret: this.secret,
            action: {
                action: MaintenanceAction.Start,
            },
        });
        try {
            if (!action.restoreBackupFilename) {
                throw new Error("Expected restoreBackupFilename but it's missing!");
            }
            await this.restoreBackup(action.restoreBackupFilename);
        }
        catch (error) {
            this.logger.error(`Encountered error running action: ${error}`);
            this.setStatus({
                active: true,
                action: action.action,
                task: 'error',
                error: '' + error,
            });
        }
    }
    async restoreBackup(filename) {
        this.setStatus({
            active: true,
            action: MaintenanceAction.RestoreDatabase,
            task: 'ready',
            progress: 0,
        });
        await this.databaseBackupService.restoreDatabaseBackup(filename, (task, progress) => this.setStatus({
            active: true,
            action: MaintenanceAction.RestoreDatabase,
            progress,
            task,
        }));
        await this.setAction({
            action: MaintenanceAction.End,
        });
    }
    async runRollback(action) {
        const isLock = await this.databaseRepository.tryLock(DatabaseLock.MaintenanceOperation);
        if (!isLock) {
            return;
        }
        this.logger.log(`Running maintenance action ${action.action}`);
        await this.systemMetadataRepository.set(SystemMetadataKey.MaintenanceMode, {
            isMaintenanceMode: true,
            secret: this.secret,
            action: {
                action: MaintenanceAction.Start,
            },
        });
        try {
            if (!action.rollbackRepositoryId || !action.rollbackSnapshotId) {
                throw new Error("Expected rollbackRepositoryId and rollbackSnapshotId but they're missing!");
            }
            await this.rollback(action.rollbackRepositoryId, action.rollbackSnapshotId);
        }
        catch (error) {
            this.logger.error(`Encountered error running action: ${error}`);
            this.setStatus({
                active: true,
                action: action.action,
                task: 'error',
                error: String(error),
                futoBackupsJobId: this.#status.futoBackupsJobId,
            });
        }
    }
    async rollback(repositoryId, snapshotId) {
        this.setStatus({
            active: true,
            action: MaintenanceAction.Rollback,
        });
        const futoBackups = this.moduleRef.get(YuccaService, { strict: false });
        const { jobId, task, immichBackupFileName } = await futoBackups.restoreSnapshotInplace(repositoryId, snapshotId);
        this.setStatus({
            active: true,
            action: MaintenanceAction.Rollback,
            futoBackupsJobId: jobId,
        });
        await task;
        if (!immichBackupFileName) {
            return this.setAction({
                action: MaintenanceAction.SelectDatabaseRestore,
            });
        }
        const backupFileName = basename(immichBackupFileName);
        await this.restoreBackup(backupFileName);
    }
    async endMaintenance() {
        const state = { isMaintenanceMode: false };
        await this.systemMetadataRepository.set(SystemMetadataKey.MaintenanceMode, state);
        this.maintenanceWebsocketRepository.clientBroadcast('AppRestartV1', state);
        this.maintenanceWebsocketRepository.serverSend('AppRestart', state);
        this.appRepository.exitApp();
    }
};
MaintenanceWorkerService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository,
        AppRepository,
        ConfigRepository,
        SystemMetadataRepository,
        MaintenanceWebsocketRepository,
        MaintenanceHealthRepository,
        StorageRepository,
        ProcessRepository,
        DatabaseRepository,
        DatabaseBackupService,
        ModuleRef])
], MaintenanceWorkerService);
export { MaintenanceWorkerService };
//# sourceMappingURL=maintenance-worker.service.js.map
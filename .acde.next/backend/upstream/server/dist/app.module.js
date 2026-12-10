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
import { OrchestrationApiModule, controllers as futoBackupsControllers } from '@futo-org/backups-orchestrator-api';
import { BullModule } from '@nestjs/bullmq';
import { Inject, Module, applyDecorators, forwardRef } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ScheduleModule, SchedulerRegistry } from '@nestjs/schedule';
import { ApiExcludeController } from '@nestjs/swagger';
import { ClsModule } from 'nestjs-cls';
import { KyselyModule } from 'nestjs-kysely';
import { OpenTelemetryModule } from 'nestjs-otel';
import { ZodSerializerInterceptor, ZodValidationPipe } from 'nestjs-zod';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { commandsAndQuestions } from "./commands/index.js";
import { IWorker } from "./constants.js";
import { controllers } from "./controllers/index.js";
import { ImmichEnvironment, ImmichWorker } from "./enum.js";
import { MaintenanceAuthGuard } from "./maintenance/maintenance-auth.guard.js";
import { MaintenanceHealthRepository } from "./maintenance/maintenance-health.repository.js";
import { MaintenanceWebsocketRepository } from "./maintenance/maintenance-websocket.repository.js";
import { MaintenanceWorkerController } from "./maintenance/maintenance-worker.controller.js";
import { MaintenanceWorkerService } from "./maintenance/maintenance-worker.service.js";
import { AuthGuard, Authenticated } from "./middleware/auth.guard.js";
import { ErrorInterceptor } from "./middleware/error.interceptor.js";
import { FileUploadInterceptor } from "./middleware/file-upload.interceptor.js";
import { GlobalExceptionFilter } from "./middleware/global-exception.filter.js";
import { LoggingInterceptor } from "./middleware/logging.interceptor.js";
import { AppRepository } from "./repositories/app.repository.js";
import { ConfigRepository } from "./repositories/config.repository.js";
import { DatabaseRepository } from "./repositories/database.repository.js";
import { EventRepository } from "./repositories/event.repository.js";
import { repositories } from "./repositories/index.js";
import { LoggingRepository } from "./repositories/logging.repository.js";
import { ProcessRepository } from "./repositories/process.repository.js";
import { StorageRepository } from "./repositories/storage.repository.js";
import { SystemMetadataRepository } from "./repositories/system-metadata.repository.js";
import { TelemetryRepository, teardownTelemetry } from "./repositories/telemetry.repository.js";
import { UserRepository } from "./repositories/user.repository.js";
import { WebsocketRepository } from "./repositories/websocket.repository.js";
import { AuthService } from "./services/auth.service.js";
import { CliService } from "./services/cli.service.js";
import { DatabaseBackupService } from "./services/database-backup.service.js";
import { services } from "./services/index.js";
import { QueueService } from "./services/queue.service.js";
import { getKyselyConfig } from "./utils/database.js";
import { configureUserAgent } from "./utils/fetch.js";
import { detectMediaLocation, getBackupsStatePath } from "./utils/storage.js";
const common = [...repositories, ...services, GlobalExceptionFilter];
const commonMiddleware = [
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_PIPE, useClass: ZodValidationPipe },
    { provide: APP_INTERCEPTOR, useClass: ZodSerializerInterceptor },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_INTERCEPTOR, useClass: ErrorInterceptor },
];
const apiMiddleware = [FileUploadInterceptor, ...commonMiddleware, { provide: APP_GUARD, useClass: AuthGuard }];
const configRepository = new ConfigRepository();
const { bull, cls, database, environment, otel, storage } = configRepository.getEnv();
const isFutoBackupsDevelopmentMode = environment !== ImmichEnvironment.Production;
const futoBackupsStatePath = getBackupsStatePath(storage.mediaLocation);
const futoBackupsCachePath = join(detectMediaLocation(storage.mediaLocation, existsSync), 'restic-cache');
for (const controller of futoBackupsControllers) {
    applyDecorators(Authenticated({ admin: true }), ApiExcludeController())(controller);
}
const commonImports = [
    ClsModule.forRoot(cls.config),
    KyselyModule.forRoot(getKyselyConfig(database.config)),
    OpenTelemetryModule.forRoot(otel),
];
const bullImports = [BullModule.forRoot(bull.config), BullModule.registerQueue(...bull.queues)];
configureUserAgent();
let BaseModule = class BaseModule {
    worker;
    authService;
    eventRepository;
    queueService;
    telemetryRepository;
    websocketRepository;
    constructor(worker, logger, authService, eventRepository, queueService, telemetryRepository, websocketRepository) {
        this.worker = worker;
        this.authService = authService;
        this.eventRepository = eventRepository;
        this.queueService = queueService;
        this.telemetryRepository = telemetryRepository;
        this.websocketRepository = websocketRepository;
        logger.setAppName(this.worker);
    }
    async onModuleInit() {
        this.telemetryRepository.setup({ repositories });
        this.queueService.setServices(services);
        this.websocketRepository.setAuthFn(async (client) => this.authService.authenticate({
            headers: client.request.headers,
            queryParams: {},
            metadata: { adminRoute: false, sharedLinkRoute: false, uri: '/api/socket.io' },
        }));
        this.eventRepository.setup({ services });
        await this.eventRepository.emit('AppBootstrap');
    }
    async onModuleDestroy() {
        await this.eventRepository.emit('AppShutdown');
        await teardownTelemetry();
    }
};
BaseModule = __decorate([
    __param(0, Inject(IWorker)),
    __metadata("design:paramtypes", [String, LoggingRepository,
        AuthService,
        EventRepository,
        QueueService,
        TelemetryRepository,
        WebsocketRepository])
], BaseModule);
export { BaseModule };
let ApiModule = class ApiModule extends BaseModule {
};
ApiModule = __decorate([
    Module({
        imports: [
            ...bullImports,
            ...commonImports,
            ScheduleModule.forRoot(),
            OrchestrationApiModule.forRootAsync({
                imports: [forwardRef(() => ApiModule)],
                inject: [AuthService],
                useFactory: (authService) => ({
                    dialect: getKyselyConfig(database.config).dialect,
                    statePath: futoBackupsStatePath,
                    cachePath: futoBackupsCachePath,
                    requireWsAuth: true,
                    requireLock: true,
                    developmentMode: isFutoBackupsDevelopmentMode,
                    authenticate: (client) => authService.authenticate({
                        headers: client.request.headers,
                        queryParams: {},
                        metadata: { adminRoute: true, sharedLinkRoute: false, uri: '/api/futo-backups/socket.io' },
                    }),
                }),
            }),
        ],
        controllers: [...controllers],
        providers: [...common, ...apiMiddleware, { provide: IWorker, useValue: ImmichWorker.Api }],
        exports: [AuthService, WebsocketRepository],
    })
], ApiModule);
export { ApiModule };
let MaintenanceModule = class MaintenanceModule {
    worker;
    maintenanceWorkerService;
    constructor(worker, logger, maintenanceWorkerService) {
        this.worker = worker;
        this.maintenanceWorkerService = maintenanceWorkerService;
        logger.setAppName(this.worker);
    }
    async onModuleInit() {
        await this.maintenanceWorkerService.init();
    }
};
MaintenanceModule = __decorate([
    Module({
        imports: [
            ...commonImports,
            OrchestrationApiModule.forRootAsync({
                imports: [forwardRef(() => MaintenanceModule)],
                inject: [MaintenanceWorkerService],
                useFactory: (maintenanceWorkerService) => ({
                    dialect: getKyselyConfig(database.config).dialect,
                    statePath: futoBackupsStatePath,
                    cachePath: futoBackupsCachePath,
                    externalBaseUrl: 'https://my.immich.app',
                    requireWsAuth: true,
                    requireLock: true,
                    developmentMode: isFutoBackupsDevelopmentMode,
                    authenticate: async (client) => {
                        await maintenanceWorkerService.authenticate(client.request.headers);
                        return { user: { isAdmin: true } };
                    },
                }),
            }),
        ],
        controllers: [MaintenanceWorkerController],
        providers: [
            ConfigRepository,
            LoggingRepository,
            StorageRepository,
            ProcessRepository,
            DatabaseRepository,
            UserRepository,
            SystemMetadataRepository,
            AppRepository,
            MaintenanceHealthRepository,
            MaintenanceWebsocketRepository,
            DatabaseBackupService,
            MaintenanceWorkerService,
            ...commonMiddleware,
            { provide: APP_GUARD, useClass: MaintenanceAuthGuard },
            { provide: IWorker, useValue: ImmichWorker.Maintenance },
        ],
        exports: [MaintenanceWorkerService, MaintenanceWebsocketRepository],
    }),
    __param(0, Inject(IWorker)),
    __metadata("design:paramtypes", [String, LoggingRepository,
        MaintenanceWorkerService])
], MaintenanceModule);
export { MaintenanceModule };
let MicroservicesModule = class MicroservicesModule extends BaseModule {
};
MicroservicesModule = __decorate([
    Module({
        imports: [...bullImports, ...commonImports],
        providers: [...common, { provide: IWorker, useValue: ImmichWorker.Microservices }, SchedulerRegistry],
    })
], MicroservicesModule);
export { MicroservicesModule };
let ImmichAdminModule = class ImmichAdminModule {
    service;
    constructor(service) {
        this.service = service;
    }
    async onModuleDestroy() {
        await this.service.cleanup();
    }
};
ImmichAdminModule = __decorate([
    Module({
        imports: [...bullImports, ...commonImports],
        providers: [...common, ...commandsAndQuestions, SchedulerRegistry],
    }),
    __metadata("design:paramtypes", [CliService])
], ImmichAdminModule);
export { ImmichAdminModule };
//# sourceMappingURL=app.module.js.map
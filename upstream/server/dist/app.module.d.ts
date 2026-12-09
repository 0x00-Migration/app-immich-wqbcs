import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ImmichWorker } from "./enum.js";
import { MaintenanceWorkerService } from "./maintenance/maintenance-worker.service.js";
import { EventRepository } from "./repositories/event.repository.js";
import { LoggingRepository } from "./repositories/logging.repository.js";
import { TelemetryRepository } from "./repositories/telemetry.repository.js";
import { WebsocketRepository } from "./repositories/websocket.repository.js";
import { AuthService } from "./services/auth.service.js";
import { CliService } from "./services/cli.service.js";
import { QueueService } from "./services/queue.service.js";
export declare class BaseModule implements OnModuleInit, OnModuleDestroy {
    private worker;
    private authService;
    private eventRepository;
    private queueService;
    private telemetryRepository;
    private websocketRepository;
    constructor(worker: ImmichWorker, logger: LoggingRepository, authService: AuthService, eventRepository: EventRepository, queueService: QueueService, telemetryRepository: TelemetryRepository, websocketRepository: WebsocketRepository);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
}
export declare class ApiModule extends BaseModule {
}
export declare class MaintenanceModule {
    private worker;
    private maintenanceWorkerService;
    constructor(worker: ImmichWorker, logger: LoggingRepository, maintenanceWorkerService: MaintenanceWorkerService);
    onModuleInit(): Promise<void>;
}
export declare class MicroservicesModule extends BaseModule {
}
export declare class ImmichAdminModule implements OnModuleDestroy {
    private service;
    constructor(service: CliService);
    onModuleDestroy(): Promise<void>;
}

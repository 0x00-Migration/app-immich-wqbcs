import { AuthDto } from "../dtos/auth.dto.js";
import { QueueResponseLegacyDto, QueuesResponseLegacyDto } from "../dtos/queue-legacy.dto.js";
import { QueueCommandDto, QueueDeleteDto, QueueJobResponseDto, QueueJobSearchDto, QueueResponseDto, QueueUpdateDto } from "../dtos/queue.dto.js";
import { QueueName } from "../enum.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
export declare class QueueService extends BaseService {
    private services;
    private nightlyJobsLock;
    onConfigInit({ newConfig: config }: ArgOf<'ConfigInit'>): Promise<void>;
    onConfigUpdate({ newConfig: config }: ArgOf<'ConfigUpdate'>): void;
    onBootstrap(): void;
    onShutdown(): void;
    private updateConcurrency;
    setServices(services: (new (...args: any[]) => unknown)[]): void;
    runCommandLegacy(name: QueueName, dto: QueueCommandDto): Promise<QueueResponseLegacyDto>;
    getAll(_auth: AuthDto): Promise<QueueResponseDto[]>;
    getAllLegacy(auth: AuthDto): Promise<QueuesResponseLegacyDto>;
    get(auth: AuthDto, name: QueueName): Promise<QueueResponseDto>;
    update(auth: AuthDto, name: QueueName, dto: QueueUpdateDto): Promise<QueueResponseDto>;
    searchJobs(auth: AuthDto, name: QueueName, dto: QueueJobSearchDto): Promise<QueueJobResponseDto[]>;
    emptyQueue(auth: AuthDto, name: QueueName, dto: QueueDeleteDto): Promise<void>;
    private getByName;
    private start;
    private isConcurrentQueue;
    handleNightlyJobs(): Promise<void>;
}

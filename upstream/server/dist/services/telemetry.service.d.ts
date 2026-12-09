import type { ArgOf, ArgsOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
export declare class TelemetryService extends BaseService {
    onBootstrap(): Promise<void>;
    onUserCreate(): void;
    onUserTrash(): void;
    onUserRestore(): void;
    onJobStart(...[queueName]: ArgsOf<'JobStart'>): void;
    onJobSuccess({ job, response }: ArgOf<'JobSuccess'>): void;
    onJobError({ job }: ArgOf<'JobError'>): void;
    onJobComplete(...[queueName]: ArgsOf<'JobComplete'>): void;
    onQueueStart({ name }: ArgOf<'QueueStart'>): void;
}

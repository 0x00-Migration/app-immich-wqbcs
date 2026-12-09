import type { AuthDto } from "../dtos/auth.dto.js";
import { JobCreateDto } from "../dtos/job.dto.js";
import { QueueResponseLegacyDto, QueuesResponseLegacyDto } from "../dtos/queue-legacy.dto.js";
import { QueueCommandDto, QueueNameParamDto } from "../dtos/queue.dto.js";
import { JobService } from "../services/job.service.js";
import { QueueService } from "../services/queue.service.js";
export declare class JobController {
    private service;
    private queueService;
    constructor(service: JobService, queueService: QueueService);
    getQueuesLegacy(auth: AuthDto): Promise<QueuesResponseLegacyDto>;
    createJob(dto: JobCreateDto): Promise<void>;
    runQueueCommandLegacy({ name }: QueueNameParamDto, dto: QueueCommandDto): Promise<QueueResponseLegacyDto>;
}

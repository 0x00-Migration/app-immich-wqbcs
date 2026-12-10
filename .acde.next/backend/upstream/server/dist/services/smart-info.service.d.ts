import { JobName, JobStatus } from "../enum.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
import type { JobOf } from "../types.js";
export declare class SmartInfoService extends BaseService {
    onConfigInit({ newConfig }: ArgOf<'ConfigInit'>): Promise<void>;
    onConfigUpdate({ oldConfig, newConfig }: ArgOf<'ConfigUpdate'>): Promise<void>;
    onConfigValidate({ newConfig }: ArgOf<'ConfigValidate'>): void;
    private init;
    handleQueueEncodeClip({ force }: JobOf<JobName.SmartSearchQueueAll>): Promise<JobStatus>;
    handleEncodeClip({ id }: JobOf<JobName.SmartSearch>): Promise<JobStatus>;
}

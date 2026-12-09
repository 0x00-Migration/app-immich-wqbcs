import { JobName, JobStatus } from "../enum.js";
import { BaseService } from "./base.service.js";
import type { JobOf } from "../types.js";
export declare class OcrService extends BaseService {
    handleQueueOcr({ force }: JobOf<JobName.OcrQueueAll>): Promise<JobStatus>;
    handleOcr({ id }: JobOf<JobName.Ocr>): Promise<JobStatus>;
    private parseOcrResults;
}

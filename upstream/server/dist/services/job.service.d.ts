import { JobCreateDto } from "../dtos/job.dto.js";
import { ArgsOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
export declare class JobService extends BaseService {
    create(dto: JobCreateDto): Promise<void>;
    onJobRun(...[queueName, job]: ArgsOf<'JobRun'>): Promise<void>;
    private onDone;
}

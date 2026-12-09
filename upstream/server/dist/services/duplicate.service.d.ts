import { BulkIdResponseDto, BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { DuplicateResolveDto, DuplicateResponseDto } from "../dtos/duplicate.dto.js";
import { JobName, JobStatus } from "../enum.js";
import { BaseService } from "./base.service.js";
import type { JobOf } from "../types.js";
export declare class DuplicateService extends BaseService {
    getDuplicates(auth: AuthDto): Promise<DuplicateResponseDto[]>;
    delete(auth: AuthDto, id: string): Promise<void>;
    deleteAll(auth: AuthDto, dto: BulkIdsDto): Promise<void>;
    resolve(auth: AuthDto, dto: DuplicateResolveDto): Promise<BulkIdResponseDto[]>;
    private resolveGroup;
    private getSyncMergeResult;
    handleQueueSearchDuplicates({ force }: JobOf<JobName.AssetDetectDuplicatesQueueAll>): Promise<JobStatus>;
    handleSearchDuplicates({ id }: JobOf<JobName.AssetDetectDuplicates>): Promise<JobStatus>;
    private updateDuplicates;
}

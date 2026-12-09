import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { TrashResponseDto } from "../dtos/trash.dto.js";
import { JobStatus } from "../enum.js";
import { BaseService } from "./base.service.js";
export declare class TrashService extends BaseService {
    restoreAssets(auth: AuthDto, dto: BulkIdsDto): Promise<TrashResponseDto>;
    restore(auth: AuthDto): Promise<TrashResponseDto>;
    empty(auth: AuthDto): Promise<TrashResponseDto>;
    onAssetsDelete(): Promise<void>;
    handleEmptyTrash(): Promise<JobStatus>;
}

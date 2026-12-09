import { BulkIdResponseDto, BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { TagBulkAssetsDto, TagBulkAssetsResponseDto, TagCreateDto, TagResponseDto, TagUpdateDto, TagUpsertDto } from "../dtos/tag.dto.js";
import { JobStatus } from "../enum.js";
import { BaseService } from "./base.service.js";
export declare class TagService extends BaseService {
    getAll(auth: AuthDto): Promise<TagResponseDto[]>;
    get(auth: AuthDto, id: string): Promise<TagResponseDto>;
    create(auth: AuthDto, dto: TagCreateDto): Promise<TagResponseDto>;
    update(auth: AuthDto, id: string, dto: TagUpdateDto): Promise<TagResponseDto>;
    upsert(auth: AuthDto, dto: TagUpsertDto): Promise<TagResponseDto[]>;
    remove(auth: AuthDto, id: string): Promise<void>;
    bulkTagAssets(auth: AuthDto, dto: TagBulkAssetsDto): Promise<TagBulkAssetsResponseDto>;
    addAssets(auth: AuthDto, id: string, dto: BulkIdsDto): Promise<BulkIdResponseDto[]>;
    removeAssets(auth: AuthDto, id: string, dto: BulkIdsDto): Promise<BulkIdResponseDto[]>;
    handleTagCleanup(): Promise<JobStatus>;
    private findOrFail;
    private updateTags;
    private syncAssetTags;
}

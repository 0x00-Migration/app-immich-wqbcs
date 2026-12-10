import { BulkIdResponseDto, BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { TagBulkAssetsDto, TagBulkAssetsResponseDto, TagCreateDto, TagResponseDto, TagUpdateDto, TagUpsertDto } from "../dtos/tag.dto.js";
import { TagService } from "../services/tag.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class TagController {
    private service;
    constructor(service: TagService);
    createTag(auth: AuthDto, dto: TagCreateDto): Promise<TagResponseDto>;
    getAllTags(auth: AuthDto): Promise<TagResponseDto[]>;
    upsertTags(auth: AuthDto, dto: TagUpsertDto): Promise<TagResponseDto[]>;
    bulkTagAssets(auth: AuthDto, dto: TagBulkAssetsDto): Promise<TagBulkAssetsResponseDto>;
    getTagById(auth: AuthDto, { id }: UUIDParamDto): Promise<TagResponseDto>;
    updateTag(auth: AuthDto, { id }: UUIDParamDto, dto: TagUpdateDto): Promise<TagResponseDto>;
    updateTagV3(auth: AuthDto, { id }: UUIDParamDto, dto: TagUpdateDto): Promise<TagResponseDto>;
    deleteTag(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    tagAssets(auth: AuthDto, { id }: UUIDParamDto, dto: BulkIdsDto): Promise<BulkIdResponseDto[]>;
    untagAssets(auth: AuthDto, dto: BulkIdsDto, { id }: UUIDParamDto): Promise<BulkIdResponseDto[]>;
}

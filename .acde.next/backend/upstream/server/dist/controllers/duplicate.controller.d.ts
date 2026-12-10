import { BulkIdResponseDto, BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { DuplicateResolveDto, DuplicateResponseDto } from "../dtos/duplicate.dto.js";
import { DuplicateService } from "../services/duplicate.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class DuplicateController {
    private service;
    constructor(service: DuplicateService);
    getAssetDuplicates(auth: AuthDto): Promise<DuplicateResponseDto[]>;
    deleteDuplicates(auth: AuthDto, dto: BulkIdsDto): Promise<void>;
    deleteDuplicate(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    resolveDuplicates(auth: AuthDto, dto: DuplicateResolveDto): Promise<BulkIdResponseDto[]>;
}

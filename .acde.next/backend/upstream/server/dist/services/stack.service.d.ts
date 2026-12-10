import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { StackCreateDto, StackResponseDto, StackSearchDto, StackUpdateDto } from "../dtos/stack.dto.js";
import { BaseService } from "./base.service.js";
import { UUIDAssetIDParamDto } from "../validation.js";
export declare class StackService extends BaseService {
    search(auth: AuthDto, dto: StackSearchDto): Promise<StackResponseDto[]>;
    create(auth: AuthDto, dto: StackCreateDto): Promise<StackResponseDto>;
    get(auth: AuthDto, id: string): Promise<StackResponseDto>;
    update(auth: AuthDto, id: string, dto: StackUpdateDto): Promise<StackResponseDto>;
    delete(auth: AuthDto, id: string): Promise<void>;
    deleteAll(auth: AuthDto, dto: BulkIdsDto): Promise<void>;
    removeAsset(auth: AuthDto, dto: UUIDAssetIDParamDto): Promise<void>;
    private findOrFail;
}

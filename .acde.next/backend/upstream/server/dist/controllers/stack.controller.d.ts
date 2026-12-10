import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { StackCreateDto, StackResponseDto, StackSearchDto, StackUpdateDto } from "../dtos/stack.dto.js";
import { StackService } from "../services/stack.service.js";
import { UUIDAssetIDParamDto, UUIDParamDto } from "../validation.js";
export declare class StackController {
    private service;
    constructor(service: StackService);
    searchStacks(auth: AuthDto, query: StackSearchDto): Promise<StackResponseDto[]>;
    createStack(auth: AuthDto, dto: StackCreateDto): Promise<StackResponseDto>;
    deleteStacks(auth: AuthDto, dto: BulkIdsDto): Promise<void>;
    getStack(auth: AuthDto, { id }: UUIDParamDto): Promise<StackResponseDto>;
    updateStack(auth: AuthDto, { id }: UUIDParamDto, dto: StackUpdateDto): Promise<StackResponseDto>;
    updateStackV3(auth: AuthDto, { id }: UUIDParamDto, dto: StackUpdateDto): Promise<StackResponseDto>;
    deleteStack(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    removeAssetFromStack(auth: AuthDto, dto: UUIDAssetIDParamDto): Promise<void>;
}

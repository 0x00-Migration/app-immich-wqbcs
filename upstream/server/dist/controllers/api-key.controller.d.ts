import { ApiKeyCreateDto, ApiKeyCreateResponseDto, ApiKeyResponseDto, ApiKeyUpdateDto } from "../dtos/api-key.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { ApiKeyService } from "../services/api-key.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class ApiKeyController {
    private service;
    constructor(service: ApiKeyService);
    createApiKey(auth: AuthDto, dto: ApiKeyCreateDto): Promise<ApiKeyCreateResponseDto>;
    getApiKeys(auth: AuthDto): Promise<ApiKeyResponseDto[]>;
    getMyApiKey(auth: AuthDto): Promise<ApiKeyResponseDto>;
    getApiKey(auth: AuthDto, { id }: UUIDParamDto): Promise<ApiKeyResponseDto>;
    updateApiKey(auth: AuthDto, { id }: UUIDParamDto, dto: ApiKeyUpdateDto): Promise<ApiKeyResponseDto>;
    updateApiKeyV3(auth: AuthDto, { id }: UUIDParamDto, dto: ApiKeyUpdateDto): Promise<ApiKeyResponseDto>;
    rotateApiKey(auth: AuthDto, { id }: UUIDParamDto): Promise<ApiKeyCreateResponseDto>;
    deleteApiKey(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
}

import type { NextFunction, Response } from 'express';
import { AssetFileResponseDto, AssetFileSearchDto } from "../dtos/asset-file.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AssetFileService } from "../services/asset-file.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class AssetFilesController {
    private service;
    private logger;
    constructor(service: AssetFileService, logger: LoggingRepository);
    searchAssetFiles(auth: AuthDto, dto: AssetFileSearchDto): Promise<AssetFileResponseDto[]>;
    getAssetFile(auth: AuthDto, { id }: UUIDParamDto): Promise<AssetFileResponseDto>;
    deleteAssetFile(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    downloadAssetFile(auth: AuthDto, { id }: UUIDParamDto, res: Response, next: NextFunction): Promise<void>;
}

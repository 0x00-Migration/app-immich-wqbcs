import { type NextFunction, type Request, type Response } from 'express';
import { AssetBulkUploadCheckResponseDto, AssetMediaResponseDto } from "../dtos/asset-media-response.dto.js";
import { AssetBulkUploadCheckDto, AssetMediaCreateDto, AssetMediaOptionsDto } from "../dtos/asset-media.dto.js";
import { AssetDownloadOriginalDto } from "../dtos/asset.dto.js";
import { type AuthDto } from "../dtos/auth.dto.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AssetMediaService } from "../services/asset-media.service.js";
import type { UploadFiles } from "../types.js";
import { UUIDParamDto } from "../validation.js";
export declare class AssetMediaController {
    private logger;
    private service;
    constructor(logger: LoggingRepository, service: AssetMediaService);
    uploadAsset(auth: AuthDto, files: UploadFiles, dto: AssetMediaCreateDto, res: Response): Promise<AssetMediaResponseDto>;
    downloadAsset(auth: AuthDto, { id }: UUIDParamDto, dto: AssetDownloadOriginalDto, res: Response, next: NextFunction): Promise<void>;
    viewAsset(auth: AuthDto, { id }: UUIDParamDto, dto: AssetMediaOptionsDto, req: Request, res: Response, next: NextFunction): Promise<void>;
    playAssetVideo(auth: AuthDto, { id }: UUIDParamDto, res: Response, next: NextFunction): Promise<void>;
    checkBulkUpload(auth: AuthDto, dto: AssetBulkUploadCheckDto): Promise<AssetBulkUploadCheckResponseDto>;
}

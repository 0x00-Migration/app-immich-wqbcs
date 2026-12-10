import { AssetFileResponseDto, AssetFileSearchDto } from "../dtos/asset-file.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { BaseService } from "./base.service.js";
import { ImmichFileResponse } from "../utils/file.js";
export declare class AssetFileService extends BaseService {
    search(auth: AuthDto, dto: AssetFileSearchDto): Promise<AssetFileResponseDto[]>;
    get(auth: AuthDto, id: string): Promise<AssetFileResponseDto>;
    download(auth: AuthDto, id: string): Promise<ImmichFileResponse>;
    delete(auth: AuthDto, id: string): Promise<void>;
}

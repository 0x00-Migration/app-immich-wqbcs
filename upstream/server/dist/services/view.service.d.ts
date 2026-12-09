import { AssetResponseDto } from "../dtos/asset-response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { BaseService } from "./base.service.js";
export declare class ViewService extends BaseService {
    getUniqueOriginalPaths(auth: AuthDto): Promise<string[]>;
    getAssetsByOriginalPath(auth: AuthDto, path: string): Promise<AssetResponseDto[]>;
}

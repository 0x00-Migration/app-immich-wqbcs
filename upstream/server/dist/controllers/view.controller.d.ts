import { AssetResponseDto } from "../dtos/asset-response.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { ViewService } from "../services/view.service.js";
export declare class ViewController {
    private service;
    constructor(service: ViewService);
    getUniqueOriginalPaths(auth: AuthDto): Promise<string[]>;
    getAssetsByOriginalPath(auth: AuthDto, path: string): Promise<AssetResponseDto[]>;
}

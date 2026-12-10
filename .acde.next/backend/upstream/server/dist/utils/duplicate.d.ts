import { AssetResponseDto } from "../dtos/asset-response.dto.js";
export declare const getExifCount: (asset: AssetResponseDto) => number;
export declare const suggestDuplicate: (assets: AssetResponseDto[]) => AssetResponseDto | undefined;
export declare const suggestDuplicateKeepAssetIds: (assets: AssetResponseDto[]) => string[];

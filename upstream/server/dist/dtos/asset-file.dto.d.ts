import { Selectable } from 'kysely';
import z from 'zod';
import { AssetFileTable } from "../schema/tables/asset-file.table.js";
declare const AssetFileSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    assetId: z.ZodUUID;
    type: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetFileType>>;
    isEdited: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    isProgressive: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    isTransparent: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
}, z.z.core.$strip>, false>;
export declare class AssetFileSearchDto extends AssetFileSearchDto_base {
}
declare const AssetFileResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    updatedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    type: z.ZodEnum<typeof import("../enum.js").AssetFileType>;
    path: z.ZodString;
    isEdited: z.ZodBoolean;
    isProgressive: z.ZodBoolean;
    isTransparent: z.ZodBoolean;
}, z.z.core.$strip>, false>;
export declare class AssetFileResponseDto extends AssetFileResponseDto_base {
}
export declare const mapAssetFile: (file: Selectable<AssetFileTable>) => AssetFileResponseDto;
export {};

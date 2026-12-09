import z from 'zod';
export declare enum AssetIdErrorReason {
    DUPLICATE = "duplicate",
    NO_PERMISSION = "no_permission",
    NOT_FOUND = "not_found"
}
export declare enum BulkIdErrorReason {
    DUPLICATE = "duplicate",
    NO_PERMISSION = "no_permission",
    NOT_FOUND = "not_found",
    UNKNOWN = "unknown",
    VALIDATION = "validation"
}
export declare const BulkIdErrorReasonSchema: z.ZodEnum<typeof BulkIdErrorReason>;
export declare const BulkIdsSchema: z.ZodObject<{
    ids: z.ZodArray<z.ZodUUID>;
}, z.z.core.$strip>;
declare const AssetIdsResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    assetId: z.ZodUUID;
    success: z.ZodBoolean;
    error: z.ZodOptional<z.ZodEnum<typeof AssetIdErrorReason>>;
}, z.z.core.$strip>, false>;
export declare class AssetIdsResponseDto extends AssetIdsResponseDto_base {
}
declare const BulkIdsDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    ids: z.ZodArray<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class BulkIdsDto extends BulkIdsDto_base {
}
declare const BulkIdResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    success: z.ZodBoolean;
    error: z.ZodOptional<z.ZodEnum<typeof BulkIdErrorReason>>;
    errorMessage: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class BulkIdResponseDto extends BulkIdResponseDto_base {
}
export {};

import z from 'zod';
declare const HlsSessionParamDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    sessionId: z.ZodUUID;
}, z.z.core.$strip>, false>;
export declare class HlsSessionParamDto extends HlsSessionParamDto_base {
}
declare const HlsVariantParamDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    sessionId: z.ZodUUID;
    variantIndex: z.z.ZodCoercedNumber<unknown>;
}, z.z.core.$strip>, false>;
export declare class HlsVariantParamDto extends HlsVariantParamDto_base {
}
declare const HlsSegmentParamDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    sessionId: z.ZodUUID;
    variantIndex: z.z.ZodCoercedNumber<unknown>;
    filename: z.ZodString;
}, z.z.core.$strip>, false>;
export declare class HlsSegmentParamDto extends HlsSegmentParamDto_base {
}
declare const HlsSegmentHeaderDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    "x-immich-hls-msn": z.ZodOptional<z.z.ZodCoercedNumber<unknown>>;
}, z.z.core.$strip>, false>;
export declare class HlsSegmentHeaderDto extends HlsSegmentHeaderDto_base {
}
declare const HlsPlaylistHeaderDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    "x-immich-hls-pos": z.ZodOptional<z.z.ZodCoercedNumber<unknown>>;
}, z.z.core.$strip>, false>;
export declare class HlsPlaylistHeaderDto extends HlsPlaylistHeaderDto_base {
}
export {};

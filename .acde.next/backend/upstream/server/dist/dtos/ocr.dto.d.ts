import z from 'zod';
declare const AssetOcrResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    assetId: z.ZodUUID;
    boxScore: z.ZodNumber;
    id: z.ZodUUID;
    text: z.ZodString;
    textScore: z.ZodNumber;
    x1: z.ZodNumber;
    x2: z.ZodNumber;
    x3: z.ZodNumber;
    x4: z.ZodNumber;
    y1: z.ZodNumber;
    y2: z.ZodNumber;
    y3: z.ZodNumber;
    y4: z.ZodNumber;
}, z.z.core.$strip>, false>;
export declare class AssetOcrResponseDto extends AssetOcrResponseDto_base {
}
export {};

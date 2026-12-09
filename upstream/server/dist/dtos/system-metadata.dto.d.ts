import z from 'zod';
declare const AdminOnboardingUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    isOnboarded: z.ZodBoolean;
}, z.z.core.$strip>, false>;
export declare class AdminOnboardingUpdateDto extends AdminOnboardingUpdateDto_base {
}
declare const AdminOnboardingResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    isOnboarded: z.ZodBoolean;
}, z.z.core.$strip>, false>;
export declare class AdminOnboardingResponseDto extends AdminOnboardingResponseDto_base {
}
declare const ReverseGeocodingStateResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    lastUpdate: z.ZodNullable<z.ZodString>;
    lastImportFileName: z.ZodNullable<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class ReverseGeocodingStateResponseDto extends ReverseGeocodingStateResponseDto_base {
}
declare const VersionCheckStateResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    checkedAt: z.ZodNullable<z.ZodString>;
    releaseVersion: z.ZodNullable<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class VersionCheckStateResponseDto extends VersionCheckStateResponseDto_base {
}
export {};

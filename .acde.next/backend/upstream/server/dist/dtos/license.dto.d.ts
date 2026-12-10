declare const LicenseKeyDto_base: import("nestjs-zod").ZodDto<import("zod").ZodObject<{
    licenseKey: import("zod").ZodString;
    activationKey: import("zod").ZodString;
}, import("zod/v4/core").$strip>, false>;
export declare class LicenseKeyDto extends LicenseKeyDto_base {
}
declare const LicenseResponseDto_base: import("nestjs-zod").ZodDto<import("zod").ZodObject<{
    licenseKey: import("zod").ZodString;
    activationKey: import("zod").ZodString;
    activatedAt: import("zod").ZodCodec<import("zod").ZodISODateTime, import("zod").ZodDate>;
}, import("zod/v4/core").$strip>, false>;
export declare class LicenseResponseDto extends LicenseResponseDto_base {
}
export {};

import z from 'zod';
declare const OnboardingDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    isOnboarded: z.ZodBoolean;
}, z.z.core.$strip>, false>;
export declare class OnboardingDto extends OnboardingDto_base {
}
export declare class OnboardingResponseDto extends OnboardingDto {
}
export {};

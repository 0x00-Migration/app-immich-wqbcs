import z from 'zod';
declare const PartnerCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    sharedWithId: z.ZodUUID;
}, z.z.core.$strip>, false>;
export declare class PartnerCreateDto extends PartnerCreateDto_base {
}
declare const PartnerUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    inTimeline: z.ZodBoolean;
}, z.z.core.$strip>, false>;
export declare class PartnerUpdateDto extends PartnerUpdateDto_base {
}
declare const PartnerSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    direction: z.ZodEnum<typeof import("../enum.js").SharingDirection>;
}, z.z.core.$strip>, false>;
export declare class PartnerSearchDto extends PartnerSearchDto_base {
}
declare const PartnerResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodString;
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    profileImagePath: z.ZodString;
    avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
    profileChangedAt: z.ZodString;
    inTimeline: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class PartnerResponseDto extends PartnerResponseDto_base {
}
export {};

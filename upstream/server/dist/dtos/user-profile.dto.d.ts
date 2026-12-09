import z from 'zod';
import { UploadFieldName } from "./asset-media.dto.js";
export declare class CreateProfileImageDto {
    [UploadFieldName.PROFILE_DATA]: Express.Multer.File;
}
declare const CreateProfileImageResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    userId: z.ZodUUID;
    profileChangedAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    profileImagePath: z.ZodString;
}, z.z.core.$strip>, false>;
export declare class CreateProfileImageResponseDto extends CreateProfileImageResponseDto_base {
}
export {};

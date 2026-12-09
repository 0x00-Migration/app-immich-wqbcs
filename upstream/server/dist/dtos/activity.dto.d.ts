import z from 'zod';
import { Activity } from "../database.js";
export declare enum ReactionLevel {
    ALBUM = "album",
    ASSET = "asset"
}
export declare enum ReactionType {
    COMMENT = "comment",
    LIKE = "like"
}
export type MaybeDuplicate<T> = {
    duplicate: boolean;
    value: T;
};
export declare const mapActivity: (activity: Activity) => ActivityResponseDto;
declare const ActivityResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    createdAt: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    user: z.ZodObject<{
        id: z.ZodUUID;
        name: z.ZodString;
        email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
        profileImagePath: z.ZodString;
        avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
        profileChangedAt: z.ZodString;
    }, z.z.core.$strip>;
    assetId: z.ZodNullable<z.ZodUUID>;
    type: z.ZodEnum<typeof ReactionType>;
    comment: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.z.core.$strip>, false>;
export declare class ActivityResponseDto extends ActivityResponseDto_base {
}
declare const ActivityCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albumId: z.ZodUUID;
    type: z.ZodEnum<typeof ReactionType>;
    assetId: z.ZodOptional<z.ZodUUID>;
    comment: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class ActivityCreateDto extends ActivityCreateDto_base {
}
declare const ActivityDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albumId: z.ZodUUID;
    assetId: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class ActivityDto extends ActivityDto_base {
}
declare const ActivitySearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albumId: z.ZodUUID;
    assetId: z.ZodOptional<z.ZodUUID>;
    type: z.ZodOptional<z.ZodEnum<typeof ReactionType>>;
    level: z.ZodOptional<z.ZodEnum<typeof ReactionLevel>>;
    userId: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class ActivitySearchDto extends ActivitySearchDto_base {
}
declare const ActivityStatisticsResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    comments: z.ZodInt;
    likes: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class ActivityStatisticsResponseDto extends ActivityStatisticsResponseDto_base {
}
export {};

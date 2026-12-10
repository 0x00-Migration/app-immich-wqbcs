import z from 'zod';
import type { UserPreferences } from "../types.js";
declare const UserPreferencesUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albums: z.ZodOptional<z.ZodObject<{
        defaultAssetOrder: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetOrder>>;
    }, z.z.core.$strip>>;
    avatar: z.ZodOptional<z.ZodObject<{
        color: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").UserAvatarColor>>;
    }, z.z.core.$strip>>;
    cast: z.ZodOptional<z.ZodObject<{
        gCastEnabled: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    download: z.ZodOptional<z.ZodObject<{
        archiveSize: z.ZodOptional<z.ZodInt>;
        includeEmbeddedVideos: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    emailNotifications: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        albumInvite: z.ZodOptional<z.ZodBoolean>;
        albumUpdate: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    folders: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        sidebarWeb: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    memories: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        duration: z.ZodOptional<z.ZodInt>;
        sidebarWeb: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    people: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        sidebarWeb: z.ZodOptional<z.ZodBoolean>;
        minimumFaces: z.ZodOptional<z.ZodInt>;
        updateStrategy: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").PersonUpdateStrategy>>;
    }, z.z.core.$strip>>;
    purchase: z.ZodOptional<z.ZodObject<{
        showSupportBadge: z.ZodOptional<z.ZodBoolean>;
        hideBuyButtonUntil: z.ZodOptional<z.ZodString>;
    }, z.z.core.$strip>>;
    ratings: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    sharedLinks: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        sidebarWeb: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    tags: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        sidebarWeb: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
    recentlyAdded: z.ZodOptional<z.ZodObject<{
        sidebarWeb: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class UserPreferencesUpdateDto extends UserPreferencesUpdateDto_base {
}
declare const UserPreferencesResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albums: z.ZodObject<{
        defaultAssetOrder: z.ZodEnum<typeof import("../enum.js").AssetOrder>;
    }, z.z.core.$strip>;
    folders: z.ZodObject<{
        enabled: z.ZodBoolean;
        sidebarWeb: z.ZodBoolean;
    }, z.z.core.$strip>;
    memories: z.ZodObject<{
        enabled: z.ZodBoolean;
        duration: z.ZodInt;
        sidebarWeb: z.ZodBoolean;
    }, z.z.core.$strip>;
    people: z.ZodObject<{
        enabled: z.ZodBoolean;
        sidebarWeb: z.ZodBoolean;
        minimumFaces: z.ZodOptional<z.ZodInt>;
        updateStrategy: z.ZodEnum<typeof import("../enum.js").PersonUpdateStrategy>;
    }, z.z.core.$strip>;
    ratings: z.ZodObject<{
        enabled: z.ZodBoolean;
    }, z.z.core.$strip>;
    sharedLinks: z.ZodObject<{
        enabled: z.ZodBoolean;
        sidebarWeb: z.ZodBoolean;
    }, z.z.core.$strip>;
    tags: z.ZodObject<{
        enabled: z.ZodBoolean;
        sidebarWeb: z.ZodBoolean;
    }, z.z.core.$strip>;
    emailNotifications: z.ZodObject<{
        enabled: z.ZodBoolean;
        albumInvite: z.ZodBoolean;
        albumUpdate: z.ZodBoolean;
    }, z.z.core.$strip>;
    download: z.ZodObject<{
        archiveSize: z.ZodInt;
        includeEmbeddedVideos: z.ZodBoolean;
    }, z.z.core.$strip>;
    purchase: z.ZodObject<{
        showSupportBadge: z.ZodBoolean;
        hideBuyButtonUntil: z.ZodString;
    }, z.z.core.$strip>;
    cast: z.ZodObject<{
        gCastEnabled: z.ZodBoolean;
    }, z.z.core.$strip>;
    recentlyAdded: z.ZodObject<{
        sidebarWeb: z.ZodBoolean;
    }, z.z.core.$strip>;
}, z.z.core.$strip>, false>;
export declare class UserPreferencesResponseDto extends UserPreferencesResponseDto_base {
}
export declare const mapPreferences: (preferences: UserPreferences) => UserPreferencesResponseDto;
export {};

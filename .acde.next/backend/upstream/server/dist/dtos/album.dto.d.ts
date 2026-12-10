import { ShallowDehydrateObject } from 'kysely';
import z from 'zod';
import { AlbumUser, AuthSharedLink } from "../database.js";
import { MapAsset } from "./asset-response.dto.js";
import { AuthDto } from "./auth.dto.js";
import { AlbumUserRole, AssetOrder } from "../enum.js";
import type { MaybeDehydrated } from "../types.js";
export declare const AlbumResponseSchema: z.ZodObject<{
    id: z.ZodUUID;
    albumName: z.ZodString;
    description: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    albumThumbnailAssetId: z.ZodNullable<z.ZodUUID>;
    shared: z.ZodBoolean;
    albumUsers: z.ZodArray<z.ZodObject<{
        user: z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
            profileImagePath: z.ZodString;
            avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
            profileChangedAt: z.ZodString;
        }, z.z.core.$strip>;
        role: z.ZodEnum<typeof AlbumUserRole>;
    }, z.z.core.$strip>>;
    hasSharedLink: z.ZodBoolean;
    assetCount: z.ZodInt;
    lastModifiedAssetTimestamp: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    isActivityEnabled: z.ZodBoolean;
    order: z.ZodOptional<z.ZodEnum<typeof AssetOrder>>;
    contributorCounts: z.ZodOptional<z.ZodArray<z.ZodObject<{
        userId: z.ZodUUID;
        assetCount: z.ZodInt;
    }, z.z.core.$strip>>>;
}, z.z.core.$strip>;
declare const AlbumUserParamDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    userId: z.ZodString;
}, z.z.core.$strip>, false>;
export declare class AlbumUserParamDto extends AlbumUserParamDto_base {
}
declare const AddUsersDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albumUsers: z.ZodArray<z.ZodObject<{
        userId: z.ZodUUID;
        role: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof AlbumUserRole>>>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class AddUsersDto extends AddUsersDto_base {
}
declare const AlbumUserCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    userId: z.ZodUUID;
    role: z.ZodEnum<typeof AlbumUserRole>;
}, z.z.core.$strip>, false>;
export declare class AlbumUserCreateDto extends AlbumUserCreateDto_base {
}
declare const CreateAlbumDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albumName: z.ZodString;
    description: z.ZodOptional<z.ZodPipe<z.ZodNullable<z.ZodString>, z.ZodTransform<string | null, string | null>>>;
    albumUsers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        userId: z.ZodUUID;
        role: z.ZodEnum<typeof AlbumUserRole>;
    }, z.z.core.$strip>>>;
    assetIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
}, z.z.core.$strip>, false>;
export declare class CreateAlbumDto extends CreateAlbumDto_base {
}
declare const AlbumsAddAssetsDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albumIds: z.ZodArray<z.ZodUUID>;
    assetIds: z.ZodArray<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class AlbumsAddAssetsDto extends AlbumsAddAssetsDto_base {
}
declare const AlbumsAddAssetsResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    success: z.ZodBoolean;
    error: z.ZodOptional<z.ZodEnum<typeof import("./asset-ids.response.dto.js").BulkIdErrorReason>>;
}, z.z.core.$strip>, false>;
export declare class AlbumsAddAssetsResponseDto extends AlbumsAddAssetsResponseDto_base {
}
declare const UpdateAlbumDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albumName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodPipe<z.ZodNullable<z.ZodString>, z.ZodTransform<string | null, string | null>>>;
    albumThumbnailAssetId: z.ZodOptional<z.ZodUUID>;
    isActivityEnabled: z.ZodOptional<z.ZodBoolean>;
    order: z.ZodOptional<z.ZodEnum<typeof AssetOrder>>;
}, z.z.core.$strip>, false>;
export declare class UpdateAlbumDto extends UpdateAlbumDto_base {
}
declare const GetAlbumsDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodOptional<z.ZodUUID>;
    name: z.ZodOptional<z.ZodString>;
    isOwned: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    isShared: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    assetId: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>, false>;
export declare class GetAlbumsDto extends GetAlbumsDto_base {
}
declare const AlbumStatisticsResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    owned: z.ZodInt;
    shared: z.ZodInt;
    notShared: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class AlbumStatisticsResponseDto extends AlbumStatisticsResponseDto_base {
}
declare const UpdateAlbumUserDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    role: z.ZodEnum<typeof AlbumUserRole>;
}, z.z.core.$strip>, false>;
export declare class UpdateAlbumUserDto extends UpdateAlbumUserDto_base {
}
declare const AlbumResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    albumName: z.ZodString;
    description: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    albumThumbnailAssetId: z.ZodNullable<z.ZodUUID>;
    shared: z.ZodBoolean;
    albumUsers: z.ZodArray<z.ZodObject<{
        user: z.ZodObject<{
            id: z.ZodUUID;
            name: z.ZodString;
            email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
            profileImagePath: z.ZodString;
            avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
            profileChangedAt: z.ZodString;
        }, z.z.core.$strip>;
        role: z.ZodEnum<typeof AlbumUserRole>;
    }, z.z.core.$strip>>;
    hasSharedLink: z.ZodBoolean;
    assetCount: z.ZodInt;
    lastModifiedAssetTimestamp: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    isActivityEnabled: z.ZodBoolean;
    order: z.ZodOptional<z.ZodEnum<typeof AssetOrder>>;
    contributorCounts: z.ZodOptional<z.ZodArray<z.ZodObject<{
        userId: z.ZodUUID;
        assetCount: z.ZodInt;
    }, z.z.core.$strip>>>;
}, z.z.core.$strip>, false>;
export declare class AlbumResponseDto extends AlbumResponseDto_base {
}
export type MapAlbumDto = {
    albumUsers?: AlbumUser[];
    assets?: ShallowDehydrateObject<MapAsset>[];
    sharedLinks?: ShallowDehydrateObject<AuthSharedLink>[];
    albumName: string;
    description: string | null;
    albumThumbnailAssetId: string | null;
    createdAt: Date;
    updatedAt: Date;
    id: string;
    isActivityEnabled: boolean;
    order: AssetOrder;
};
export declare const mapAlbum: (entity: MaybeDehydrated<MapAlbumDto>, { auth }?: {
    auth?: AuthDto;
}) => AlbumResponseDto;
export {};

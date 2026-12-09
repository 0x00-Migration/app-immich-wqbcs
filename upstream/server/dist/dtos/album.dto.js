import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { HistoryBuilder } from "../decorators.js";
import { BulkIdErrorReasonSchema } from "./asset-ids.response.dto.js";
import { UserResponseSchema, mapUser } from "./user.dto.js";
import { AlbumUserRole, AlbumUserRoleSchema, AssetOrderSchema } from "../enum.js";
import { asDateTimeString } from "../utils/date.js";
import { stringToBool } from "../validation.js";
const AlbumUserAddSchema = z
    .object({
    userId: z.uuidv4().describe('User ID'),
    role: AlbumUserRoleSchema.default(AlbumUserRole.Editor).optional().describe('Album user role'),
})
    .meta({ id: 'AlbumUserAddDto' });
const AddUsersSchema = z
    .object({
    albumUsers: z.array(AlbumUserAddSchema).min(1).describe('Album users to add'),
})
    .meta({ id: 'AddUsersDto' });
const AlbumUserCreateSchema = z
    .object({
    userId: z.uuidv4().describe('User ID'),
    role: AlbumUserRoleSchema,
})
    .meta({ id: 'AlbumUserCreateDto' });
const CreateAlbumSchema = z
    .object({
    albumName: z.string().describe('Album name'),
    description: z
        .string()
        .nullable()
        .transform((value) => (value === '' ? null : value))
        .optional()
        .describe('Album description')
        .meta({
        ...new HistoryBuilder()
            .added('v1')
            .updated('v3', 'Sending an empty string is deprecated; send null instead. Empty strings will no longer be coerced to null in v4.')
            .getExtensions(),
    }),
    albumUsers: z.array(AlbumUserCreateSchema).optional().describe('Album users'),
    assetIds: z.array(z.uuidv4()).optional().describe('Initial asset IDs'),
})
    .meta({ id: 'CreateAlbumDto' });
const AlbumsAddAssetsSchema = z
    .object({
    albumIds: z.array(z.uuidv4()).describe('Album IDs'),
    assetIds: z.array(z.uuidv4()).describe('Asset IDs'),
})
    .meta({ id: 'AlbumsAddAssetsDto' });
const AlbumsAddAssetsResponseSchema = z
    .object({
    success: z.boolean().describe('Operation success'),
    error: BulkIdErrorReasonSchema.optional(),
})
    .meta({ id: 'AlbumsAddAssetsResponseDto' });
const UpdateAlbumSchema = z
    .object({
    albumName: z.string().optional().describe('Album name'),
    description: z
        .string()
        .nullable()
        .transform((value) => (value === '' ? null : value))
        .optional()
        .describe('Album description')
        .meta({
        ...new HistoryBuilder()
            .added('v1')
            .updated('v3', 'Sending an empty string is deprecated; send null instead. Empty strings will no longer be coerced to null in v4.')
            .getExtensions(),
    }),
    albumThumbnailAssetId: z.uuidv4().optional().describe('Album thumbnail asset ID'),
    isActivityEnabled: z.boolean().optional().describe('Enable activity feed'),
    order: AssetOrderSchema.optional(),
})
    .meta({ id: 'UpdateAlbumDto' });
const GetAlbumsSchema = z
    .object({
    id: z.uuidv4().optional().describe('Album ID'),
    name: z.string().optional().describe('Album name (exact match)'),
    isOwned: stringToBool
        .optional()
        .describe('Filter by ownership: true = only owned, false = only shared-with-me, undefined = no filter'),
    isShared: stringToBool
        .optional()
        .describe('Filter by shared status: true = only shared, false = not shared, undefined = no filter'),
    assetId: z.uuidv4().optional().describe('Filter albums containing this asset ID (ignores other parameters)'),
})
    .meta({ id: 'GetAlbumsDto' });
const AlbumStatisticsResponseSchema = z
    .object({
    owned: z.int().min(0).describe('Number of owned albums'),
    shared: z.int().min(0).describe('Number of shared albums'),
    notShared: z.int().min(0).describe('Number of non-shared albums'),
})
    .meta({ id: 'AlbumStatisticsResponseDto' });
const UpdateAlbumUserSchema = z
    .object({
    role: AlbumUserRoleSchema,
})
    .meta({ id: 'UpdateAlbumUserDto' });
const AlbumUserResponseSchema = z
    .object({
    user: UserResponseSchema,
    role: AlbumUserRoleSchema,
})
    .meta({ id: 'AlbumUserResponseDto' });
const ContributorCountResponseSchema = z
    .object({
    userId: z.uuidv4().describe('User ID'),
    assetCount: z.int().min(0).describe('Number of assets contributed'),
})
    .meta({ id: 'ContributorCountResponseDto' });
export const AlbumResponseSchema = z
    .object({
    id: z.uuidv4().describe('Album ID'),
    albumName: z.string().describe('Album name'),
    description: z
        .string()
        .describe('Album description')
        .meta({
        ...new HistoryBuilder()
            .added('v1')
            .updated('v3', 'An empty string is returned instead of null for backwards compatibility; null will be returned in v4.')
            .getExtensions(),
    }),
    createdAt: z.string().meta({ format: 'date-time' }).describe('Creation date'),
    updatedAt: z.string().meta({ format: 'date-time' }).describe('Last update date'),
    albumThumbnailAssetId: z.uuidv4().nullable().describe('Thumbnail asset ID'),
    shared: z.boolean().describe('Is shared album'),
    albumUsers: z
        .array(AlbumUserResponseSchema)
        .min(1)
        .describe('First entry is always the album owner. Second entry is the auth user, if it differs from the owner. The rest are ordered alphabetically.'),
    hasSharedLink: z.boolean().describe('Has shared link'),
    assetCount: z.int().min(0).describe('Number of assets'),
    lastModifiedAssetTimestamp: z
        .string()
        .meta({ format: 'date-time' })
        .optional()
        .describe('Last modified asset timestamp'),
    startDate: z
        .string()
        .meta({ format: 'date-time' })
        .optional()
        .describe('UTC representation of (local) start date (earliest asset)'),
    endDate: z
        .string()
        .meta({ format: 'date-time' })
        .optional()
        .describe('UTC representation of (local) end date (latest asset)'),
    isActivityEnabled: z.boolean().describe('Activity feed enabled'),
    order: AssetOrderSchema.optional(),
    contributorCounts: z.array(ContributorCountResponseSchema).optional(),
})
    .meta({ id: 'AlbumResponseDto' });
const AlbumUserParamSchema = z.object({
    id: z.uuidv4().describe('Album ID'),
    userId: z
        .string()
        .refine((value) => value === 'me' || z.uuidv4().safeParse(value).success, {
        error: 'Must be a UUID v4 or "me"',
    })
        .describe('Album user ID, or "me" to reference the current user.')
        .meta(new HistoryBuilder().updated('v3', '"me" as a value is deprecated').getExtensions()),
});
export class AlbumUserParamDto extends createZodDto(AlbumUserParamSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AddUsersDto extends createZodDto(AddUsersSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AlbumUserCreateDto extends createZodDto(AlbumUserCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class CreateAlbumDto extends createZodDto(CreateAlbumSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AlbumsAddAssetsDto extends createZodDto(AlbumsAddAssetsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AlbumsAddAssetsResponseDto extends createZodDto(AlbumsAddAssetsResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class UpdateAlbumDto extends createZodDto(UpdateAlbumSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class GetAlbumsDto extends createZodDto(GetAlbumsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AlbumStatisticsResponseDto extends createZodDto(AlbumStatisticsResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class UpdateAlbumUserDto extends createZodDto(UpdateAlbumUserSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class AlbumResponseDto extends createZodDto(AlbumResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
class AlbumUserResponseDto extends createZodDto(AlbumUserResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export const mapAlbum = (entity, { auth } = {}) => {
    const albumUsers = [];
    if (entity.albumUsers) {
        for (const albumUser of entity.albumUsers) {
            const user = mapUser(albumUser.user);
            albumUsers.push({
                user,
                role: albumUser.role,
            });
        }
    }
    const assets = entity.assets || [];
    const hasSharedLink = !!entity.sharedLinks && entity.sharedLinks.length > 0;
    const hasSharedUser = albumUsers.length > 1;
    let startDate = assets.at(0)?.localDateTime;
    let endDate = assets.at(-1)?.localDateTime;
    if (startDate && endDate && startDate > endDate) {
        [startDate, endDate] = [endDate, startDate];
    }
    return {
        albumName: entity.albumName,
        description: entity.description ?? '',
        albumThumbnailAssetId: entity.albumThumbnailAssetId,
        createdAt: asDateTimeString(entity.createdAt),
        updatedAt: asDateTimeString(entity.updatedAt),
        id: entity.id,
        albumUsers: auth?.sharedLink ? [] : albumUsers,
        shared: hasSharedUser || hasSharedLink,
        hasSharedLink,
        startDate: asDateTimeString(startDate),
        endDate: asDateTimeString(endDate),
        assetCount: entity.assets?.length || 0,
        isActivityEnabled: entity.isActivityEnabled,
        order: entity.order,
    };
};
//# sourceMappingURL=album.dto.js.map
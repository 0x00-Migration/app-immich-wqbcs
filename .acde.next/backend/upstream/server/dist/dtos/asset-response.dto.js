import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { HistoryBuilder } from "../decorators.js";
import { isMetadataHidden } from "./auth.dto.js";
import { ExifResponseSchema, mapExif } from "./exif.dto.js";
import { PersonResponseSchema, mapPerson } from "./person.dto.js";
import { TagResponseSchema, mapTag } from "./tag.dto.js";
import { UserResponseSchema, mapUser } from "./user.dto.js";
import { AssetTypeSchema, AssetVisibility, AssetVisibilitySchema, } from "../enum.js";
import { hexOrBufferToBase64 } from "../utils/bytes.js";
import { asDateTimeString } from "../utils/date.js";
import { mimeTypes } from "../utils/mime-types.js";
const SanitizedAssetResponseSchema = z
    .object({
    id: z.uuidv4().describe('Asset ID'),
    type: AssetTypeSchema,
    thumbhash: z
        .string()
        .describe('Thumbhash for thumbnail generation (base64) also used as the c query param for thumbnail cache busting.')
        .nullable(),
    originalMimeType: z.string().optional().describe('Original MIME type'),
    localDateTime: z
        .string()
        .meta({ format: 'date-time' })
        .describe('The local date and time when the photo/video was taken, derived from EXIF metadata. This represents the photographer\'s local time regardless of timezone, stored as a timezone-agnostic timestamp. Used for timeline grouping by "local" days and months.'),
    duration: z.int32().min(0).nullable().describe('Video/gif duration in milliseconds (null for static images)'),
    livePhotoVideoId: z.string().nullish().describe('Live photo video ID'),
    hasMetadata: z.boolean().describe('Whether asset has metadata'),
    width: z.int().min(0).nullable().describe('Asset width'),
    height: z.int().min(0).nullable().describe('Asset height'),
})
    .meta({ id: 'SanitizedAssetResponseDto' });
export class SanitizedAssetResponseDto extends createZodDto(SanitizedAssetResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const AssetStackResponseSchema = z
    .object({
    id: z.uuidv4().describe('Stack ID'),
    primaryAssetId: z.uuidv4().describe('Primary asset ID'),
    assetCount: z.int().min(0).describe('Number of assets in stack'),
})
    .meta({ id: 'AssetStackResponseDto' });
export const AssetResponseSchema = SanitizedAssetResponseSchema.extend(z.object({
    createdAt: z
        .string()
        .meta({ format: 'date-time' })
        .describe('The UTC timestamp when the asset was originally uploaded to Immich.'),
    ownerId: z.uuidv4().describe('Owner user ID'),
    owner: UserResponseSchema.optional(),
    libraryId: z
        .uuidv4()
        .nullish()
        .describe('Library ID')
        .meta(new HistoryBuilder().added('v1').deprecated('v1').getExtensions()),
    originalPath: z.string().describe('Original file path'),
    originalFileName: z.string().describe('Original file name'),
    fileCreatedAt: z
        .string()
        .meta({ format: 'date-time' })
        .describe('The actual UTC timestamp when the file was created/captured, preserving timezone information. This is the authoritative timestamp for chronological sorting within timeline groups. Combined with timezone data, this can be used to determine the exact moment the photo was taken.'),
    fileModifiedAt: z
        .string()
        .meta({ format: 'date-time' })
        .describe('The UTC timestamp when the file was last modified on the filesystem. This reflects the last time the physical file was changed, which may be different from when the photo was originally taken.'),
    updatedAt: z
        .string()
        .meta({ format: 'date-time' })
        .describe('The UTC timestamp when the asset record was last updated in the database. This is automatically maintained by the database and reflects when any field in the asset was last modified.'),
    isFavorite: z.boolean().describe('Is favorite'),
    isArchived: z.boolean().describe('Is archived'),
    isTrashed: z.boolean().describe('Is trashed'),
    isOffline: z.boolean().describe('Is offline'),
    visibility: AssetVisibilitySchema,
    exifInfo: ExifResponseSchema.optional(),
    tags: z.array(TagResponseSchema).optional(),
    people: z.array(PersonResponseSchema).optional(),
    checksum: z.string().describe('Base64 encoded SHA1 hash'),
    stack: AssetStackResponseSchema.nullish(),
    duplicateId: z.uuidv4().nullish().describe('Duplicate group ID'),
    resized: z
        .boolean()
        .optional()
        .describe('Is resized')
        .meta(new HistoryBuilder().added('v1').deprecated('v1.113.0').getExtensions()),
    isEdited: z
        .boolean()
        .describe('Is edited')
        .meta(new HistoryBuilder().added('v2.5.0').beta('v2.5.0').getExtensions()),
}).shape).meta({ id: 'AssetResponseDto' });
export class AssetResponseDto extends createZodDto(AssetResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
const peopleFromFaces = (faces) => {
    if (!faces) {
        return [];
    }
    const peopleMap = new Map();
    for (const face of faces) {
        if (face.person && !peopleMap.has(face.person.personGroupId)) {
            peopleMap.set(face.person.personGroupId, mapPerson(face.person));
        }
    }
    return peopleMap.values().toArray();
};
const mapStack = (entity) => {
    if (!entity.stack) {
        return null;
    }
    return {
        id: entity.stack.id,
        primaryAssetId: entity.stack.primaryAssetId,
        assetCount: entity.stack.assetCount ?? entity.stack.assets.length + 1,
    };
};
export function mapAsset(entity, options = {}) {
    const { withStack = false, auth } = options;
    if (isMetadataHidden(auth)) {
        const sanitizedAssetResponse = {
            id: entity.id,
            type: entity.type,
            originalMimeType: mimeTypes.lookup(entity.originalFileName),
            thumbhash: entity.thumbhash ? hexOrBufferToBase64(entity.thumbhash) : null,
            localDateTime: asDateTimeString(entity.localDateTime),
            duration: entity.duration,
            livePhotoVideoId: entity.livePhotoVideoId,
            hasMetadata: false,
            width: entity.width,
            height: entity.height,
        };
        return sanitizedAssetResponse;
    }
    return {
        id: entity.id,
        createdAt: asDateTimeString(entity.createdAt),
        ownerId: entity.ownerId,
        owner: entity.owner && !auth?.sharedLink ? mapUser(entity.owner) : undefined,
        libraryId: entity.libraryId,
        type: entity.type,
        originalPath: entity.originalPath,
        originalFileName: entity.originalFileName,
        originalMimeType: mimeTypes.lookup(entity.originalFileName),
        thumbhash: entity.thumbhash ? hexOrBufferToBase64(entity.thumbhash) : null,
        fileCreatedAt: asDateTimeString(entity.fileCreatedAt),
        fileModifiedAt: asDateTimeString(entity.fileModifiedAt),
        localDateTime: asDateTimeString(entity.localDateTime),
        updatedAt: asDateTimeString(entity.updatedAt),
        isFavorite: options.auth?.user.id === entity.ownerId && entity.isFavorite,
        isArchived: entity.visibility === AssetVisibility.Archive,
        isTrashed: !!entity.deletedAt,
        visibility: entity.visibility,
        duration: entity.duration,
        exifInfo: entity.exifInfo ? mapExif(entity.exifInfo) : undefined,
        livePhotoVideoId: entity.livePhotoVideoId,
        tags: entity.tags?.map((tag) => mapTag(tag)),
        people: auth?.sharedLink ? [] : peopleFromFaces(entity.faces),
        checksum: hexOrBufferToBase64(entity.checksum),
        stack: withStack ? mapStack(entity) : undefined,
        isOffline: entity.isOffline,
        hasMetadata: true,
        duplicateId: entity.duplicateId,
        resized: true,
        width: entity.width,
        height: entity.height,
        isEdited: entity.isEdited,
    };
}
//# sourceMappingURL=asset-response.dto.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { ExtraModel } from "../decorators.js";
import { AssetEditActionSchema } from "./editing.dto.js";
import { AlbumUserRole, AlbumUserRoleSchema, AssetOrderSchema, AssetTypeSchema, AssetVisibilitySchema, MemoryTypeSchema, SyncEntityType, SyncEntityTypeSchema, SyncRequestTypeSchema, UserAvatarColorSchema, UserMetadataKeySchema, } from "../enum.js";
import { isoDatetimeToDate } from "../validation.js";
const SyncUserV1Schema = z
    .object({
    id: z.uuidv4().describe('User ID'),
    name: z.string().describe('User name'),
    email: z.string().describe('User email'),
    avatarColor: UserAvatarColorSchema.nullish(),
    deletedAt: isoDatetimeToDate.nullable().describe('User deleted at'),
    hasProfileImage: z.boolean().describe('User has profile image'),
    profileChangedAt: isoDatetimeToDate.describe('User profile changed at'),
})
    .meta({ id: 'SyncUserV1' });
const SyncAuthUserV1Schema = SyncUserV1Schema.merge(z.object({
    isAdmin: z.boolean().describe('User is admin'),
    pinCode: z.string().nullable().describe('User pin code'),
    oauthId: z.string().describe('User OAuth ID'),
    storageLabel: z.string().nullable().describe('User storage label'),
    quotaSizeInBytes: z.int().nullable().describe('Quota size in bytes'),
    quotaUsageInBytes: z.int().describe('Quota usage in bytes'),
})).meta({ id: 'SyncAuthUserV1' });
const SyncAuthUserV2Schema = SyncAuthUserV1Schema.extend({
    oauthId: z.string().nullable().describe('User OAuth ID'),
}).meta({ id: 'SyncAuthUserV2' });
const SyncUserDeleteV1Schema = z.object({ userId: z.uuidv4().describe('User ID') }).meta({ id: 'SyncUserDeleteV1' });
const SyncPartnerV1Schema = z
    .object({
    sharedById: z.uuidv4().describe('Shared by ID'),
    sharedWithId: z.uuidv4().describe('Shared with ID'),
    inTimeline: z.boolean().describe('In timeline'),
})
    .meta({ id: 'SyncPartnerV1' });
const SyncPartnerDeleteV1Schema = z
    .object({
    sharedById: z.uuidv4().describe('Shared by ID'),
    sharedWithId: z.uuidv4().describe('Shared with ID'),
})
    .meta({ id: 'SyncPartnerDeleteV1' });
const SyncAssetV1Schema = z
    .object({
    id: z.uuidv4().describe('Asset ID'),
    ownerId: z.uuidv4().describe('Owner ID'),
    originalFileName: z.string().describe('Original file name'),
    thumbhash: z.string().nullable().describe('Thumbhash'),
    checksum: z.string().describe('Checksum'),
    fileCreatedAt: isoDatetimeToDate.nullable().describe('File created at'),
    fileModifiedAt: isoDatetimeToDate.nullable().describe('File modified at'),
    createdAt: isoDatetimeToDate.nullable().describe('Uploaded to Immich at'),
    localDateTime: isoDatetimeToDate.nullable().describe('Local date time'),
    duration: z.string().nullable().describe('Duration'),
    type: AssetTypeSchema,
    deletedAt: isoDatetimeToDate.nullable().describe('Deleted at'),
    isFavorite: z.boolean().describe('Is favorite'),
    visibility: AssetVisibilitySchema,
    livePhotoVideoId: z.string().nullable().describe('Live photo video ID'),
    stackId: z.string().nullable().describe('Stack ID'),
    libraryId: z.string().nullable().describe('Library ID'),
    width: z.int().nullable().describe('Asset width'),
    height: z.int().nullable().describe('Asset height'),
    isEdited: z.boolean().describe('Is edited'),
})
    .meta({ id: 'SyncAssetV1' });
const SyncAssetV2Schema = z
    .object({
    id: z.uuidv4().describe('Asset ID'),
    ownerId: z.uuidv4().describe('Owner ID'),
    originalFileName: z.string().describe('Original file name'),
    thumbhash: z.string().nullable().describe('Thumbhash'),
    checksum: z.string().describe('Checksum'),
    fileCreatedAt: isoDatetimeToDate.nullable().describe('File created at'),
    fileModifiedAt: isoDatetimeToDate.nullable().describe('File modified at'),
    createdAt: isoDatetimeToDate.nullable().describe('Uploaded to Immich at'),
    localDateTime: isoDatetimeToDate.nullable().describe('Local date time'),
    duration: z.int32().min(0).nullable().describe('Duration'),
    type: AssetTypeSchema,
    deletedAt: isoDatetimeToDate.nullable().describe('Deleted at'),
    isFavorite: z.boolean().describe('Is favorite'),
    visibility: AssetVisibilitySchema,
    livePhotoVideoId: z.string().nullable().describe('Live photo video ID'),
    stackId: z.string().nullable().describe('Stack ID'),
    libraryId: z.string().nullable().describe('Library ID'),
    width: z.int().nullable().describe('Asset width'),
    height: z.int().nullable().describe('Asset height'),
    isEdited: z.boolean().describe('Is edited'),
})
    .meta({ id: 'SyncAssetV2' });
let SyncUserV1 = class SyncUserV1 extends createZodDto(SyncUserV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncUserV1 = __decorate([
    ExtraModel()
], SyncUserV1);
let SyncAuthUserV1 = class SyncAuthUserV1 extends createZodDto(SyncAuthUserV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAuthUserV1 = __decorate([
    ExtraModel()
], SyncAuthUserV1);
let SyncAuthUserV2 = class SyncAuthUserV2 extends createZodDto(SyncAuthUserV2Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAuthUserV2 = __decorate([
    ExtraModel()
], SyncAuthUserV2);
let SyncUserDeleteV1 = class SyncUserDeleteV1 extends createZodDto(SyncUserDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncUserDeleteV1 = __decorate([
    ExtraModel()
], SyncUserDeleteV1);
let SyncPartnerV1 = class SyncPartnerV1 extends createZodDto(SyncPartnerV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncPartnerV1 = __decorate([
    ExtraModel()
], SyncPartnerV1);
let SyncPartnerDeleteV1 = class SyncPartnerDeleteV1 extends createZodDto(SyncPartnerDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncPartnerDeleteV1 = __decorate([
    ExtraModel()
], SyncPartnerDeleteV1);
let SyncAssetV1 = class SyncAssetV1 extends createZodDto(SyncAssetV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetV1 = __decorate([
    ExtraModel()
], SyncAssetV1);
export { SyncAssetV1 };
let SyncAssetV2 = class SyncAssetV2 extends createZodDto(SyncAssetV2Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetV2 = __decorate([
    ExtraModel()
], SyncAssetV2);
export { SyncAssetV2 };
const SyncAssetDeleteV1Schema = z
    .object({ assetId: z.uuidv4().describe('Asset ID') })
    .meta({ id: 'SyncAssetDeleteV1' });
const SyncAssetExifV1Schema = z
    .object({
    assetId: z.uuidv4().describe('Asset ID'),
    description: z.string().nullable().describe('Description'),
    exifImageWidth: z.int().nullable().describe('Exif image width'),
    exifImageHeight: z.int().nullable().describe('Exif image height'),
    fileSizeInByte: z.int().nullable().describe('File size in byte'),
    orientation: z.string().nullable().describe('Orientation'),
    dateTimeOriginal: isoDatetimeToDate.nullable().describe('Date time original'),
    modifyDate: isoDatetimeToDate.nullable().describe('Modify date'),
    timeZone: z.string().nullable().describe('Time zone'),
    latitude: z.number().meta({ format: 'double' }).nullable().describe('Latitude'),
    longitude: z.number().meta({ format: 'double' }).nullable().describe('Longitude'),
    projectionType: z.string().nullable().describe('Projection type'),
    city: z.string().nullable().describe('City'),
    state: z.string().nullable().describe('State'),
    country: z.string().nullable().describe('Country'),
    make: z.string().nullable().describe('Make'),
    model: z.string().nullable().describe('Model'),
    lensModel: z.string().nullable().describe('Lens model'),
    fNumber: z.number().meta({ format: 'double' }).nullable().describe('F number'),
    focalLength: z.number().meta({ format: 'double' }).nullable().describe('Focal length'),
    iso: z.int().nullable().describe('ISO'),
    exposureTime: z.string().nullable().describe('Exposure time'),
    profileDescription: z.string().nullable().describe('Profile description'),
    rating: z.int().nullable().describe('Rating'),
    fps: z.number().meta({ format: 'double' }).nullable().describe('FPS'),
})
    .meta({ id: 'SyncAssetExifV1' });
const SyncAssetMetadataV1Schema = z
    .object({
    assetId: z.uuidv4().describe('Asset ID'),
    key: z.string().describe('Key'),
    value: z.record(z.string(), z.unknown()).describe('Value'),
})
    .meta({ id: 'SyncAssetMetadataV1' });
const SyncAssetMetadataDeleteV1Schema = z
    .object({
    assetId: z.uuidv4().describe('Asset ID'),
    key: z.string().describe('Key'),
})
    .meta({ id: 'SyncAssetMetadataDeleteV1' });
const SyncAssetEditV1Schema = z
    .object({
    id: z.uuidv4().describe('Edit ID'),
    assetId: z.uuidv4().describe('Asset ID'),
    action: AssetEditActionSchema,
    parameters: z.record(z.string(), z.unknown()).describe('Edit parameters'),
    sequence: z.int().describe('Edit sequence'),
})
    .meta({ id: 'SyncAssetEditV1' });
const SyncAssetEditDeleteV1Schema = z
    .object({ editId: z.uuidv4().describe('Edit ID') })
    .meta({ id: 'SyncAssetEditDeleteV1' });
let SyncAssetDeleteV1 = class SyncAssetDeleteV1 extends createZodDto(SyncAssetDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetDeleteV1 = __decorate([
    ExtraModel()
], SyncAssetDeleteV1);
let SyncAssetExifV1 = class SyncAssetExifV1 extends createZodDto(SyncAssetExifV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetExifV1 = __decorate([
    ExtraModel()
], SyncAssetExifV1);
export { SyncAssetExifV1 };
let SyncAssetMetadataV1 = class SyncAssetMetadataV1 extends createZodDto(SyncAssetMetadataV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetMetadataV1 = __decorate([
    ExtraModel()
], SyncAssetMetadataV1);
let SyncAssetMetadataDeleteV1 = class SyncAssetMetadataDeleteV1 extends createZodDto(SyncAssetMetadataDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetMetadataDeleteV1 = __decorate([
    ExtraModel()
], SyncAssetMetadataDeleteV1);
let SyncAssetEditV1 = class SyncAssetEditV1 extends createZodDto(SyncAssetEditV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetEditV1 = __decorate([
    ExtraModel()
], SyncAssetEditV1);
export { SyncAssetEditV1 };
let SyncAssetEditDeleteV1 = class SyncAssetEditDeleteV1 extends createZodDto(SyncAssetEditDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetEditDeleteV1 = __decorate([
    ExtraModel()
], SyncAssetEditDeleteV1);
const SyncAlbumDeleteV1Schema = z
    .object({ albumId: z.uuidv4().describe('Album ID') })
    .meta({ id: 'SyncAlbumDeleteV1' });
const SyncAlbumUserDeleteV1Schema = z
    .object({
    albumId: z.uuidv4().describe('Album ID'),
    userId: z.uuidv4().describe('User ID'),
})
    .meta({ id: 'SyncAlbumUserDeleteV1' });
const SyncAlbumUserV1Schema = z
    .object({
    albumId: z.uuidv4().describe('Album ID'),
    userId: z.uuidv4().describe('User ID'),
    role: AlbumUserRoleSchema,
})
    .meta({ id: 'SyncAlbumUserV1' });
const SyncAlbumV1Schema = z
    .object({
    id: z.uuidv4().describe('Album ID'),
    ownerId: z.uuidv4().describe('Owner ID'),
    name: z.string().describe('Album name'),
    description: z.string().describe('Album description'),
    createdAt: isoDatetimeToDate.describe('Created at'),
    updatedAt: isoDatetimeToDate.describe('Updated at'),
    thumbnailAssetId: z.string().nullable().describe('Thumbnail asset ID'),
    isActivityEnabled: z.boolean().describe('Is activity enabled'),
    order: AssetOrderSchema,
})
    .meta({ id: 'SyncAlbumV1' });
const SyncAlbumV2Schema = z
    .object({
    id: z.uuidv4().describe('Album ID'),
    name: z.string().describe('Album name'),
    description: z.string().describe('Album description'),
    createdAt: isoDatetimeToDate.describe('Created at'),
    updatedAt: isoDatetimeToDate.describe('Updated at'),
    thumbnailAssetId: z.string().nullable().describe('Thumbnail asset ID'),
    isActivityEnabled: z.boolean().describe('Is activity enabled'),
    order: AssetOrderSchema,
})
    .meta({ id: 'SyncAlbumV2' });
const SyncAlbumToAssetV1Schema = z
    .object({
    albumId: z.uuidv4().describe('Album ID'),
    assetId: z.uuidv4().describe('Asset ID'),
})
    .meta({ id: 'SyncAlbumToAssetV1' });
const SyncAlbumToAssetDeleteV1Schema = z
    .object({
    albumId: z.uuidv4().describe('Album ID'),
    assetId: z.uuidv4().describe('Asset ID'),
})
    .meta({ id: 'SyncAlbumToAssetDeleteV1' });
let SyncAlbumDeleteV1 = class SyncAlbumDeleteV1 extends createZodDto(SyncAlbumDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAlbumDeleteV1 = __decorate([
    ExtraModel()
], SyncAlbumDeleteV1);
let SyncAlbumUserDeleteV1 = class SyncAlbumUserDeleteV1 extends createZodDto(SyncAlbumUserDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAlbumUserDeleteV1 = __decorate([
    ExtraModel()
], SyncAlbumUserDeleteV1);
let SyncAlbumUserV1 = class SyncAlbumUserV1 extends createZodDto(SyncAlbumUserV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAlbumUserV1 = __decorate([
    ExtraModel()
], SyncAlbumUserV1);
let SyncAlbumV1 = class SyncAlbumV1 extends createZodDto(SyncAlbumV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAlbumV1 = __decorate([
    ExtraModel()
], SyncAlbumV1);
let SyncAlbumV2 = class SyncAlbumV2 extends createZodDto(SyncAlbumV2Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAlbumV2 = __decorate([
    ExtraModel()
], SyncAlbumV2);
let SyncAlbumToAssetV1 = class SyncAlbumToAssetV1 extends createZodDto(SyncAlbumToAssetV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAlbumToAssetV1 = __decorate([
    ExtraModel()
], SyncAlbumToAssetV1);
let SyncAlbumToAssetDeleteV1 = class SyncAlbumToAssetDeleteV1 extends createZodDto(SyncAlbumToAssetDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAlbumToAssetDeleteV1 = __decorate([
    ExtraModel()
], SyncAlbumToAssetDeleteV1);
export function syncAlbumV2ToV1(albumV2, albumUsers) {
    const owner = albumUsers.find(({ role }) => role === AlbumUserRole.Owner);
    return { ...albumV2, ownerId: owner.userId };
}
const SyncMemoryV1Schema = z
    .object({
    id: z.uuidv4().describe('Memory ID'),
    createdAt: isoDatetimeToDate.describe('Created at'),
    updatedAt: isoDatetimeToDate.describe('Updated at'),
    deletedAt: isoDatetimeToDate.nullable().describe('Deleted at'),
    ownerId: z.uuidv4().describe('Owner ID'),
    type: MemoryTypeSchema.extract(['OnThisDay']).meta({ id: 'MemoryTypeV1' }),
    data: z.record(z.string(), z.unknown()).describe('Data'),
    isSaved: z.boolean().describe('Is saved'),
    memoryAt: isoDatetimeToDate.describe('Memory at'),
    seenAt: isoDatetimeToDate.nullable().describe('Seen at'),
    showAt: isoDatetimeToDate.nullable().describe('Show at'),
    hideAt: isoDatetimeToDate.nullable().describe('Hide at'),
})
    .meta({ id: 'SyncMemoryV1' });
const SyncMemoryV2Schema = SyncMemoryV1Schema.extend({
    type: MemoryTypeSchema,
}).meta({ id: 'SyncMemoryV2' });
const SyncMemoryDeleteV1Schema = z
    .object({ memoryId: z.uuidv4().describe('Memory ID') })
    .meta({ id: 'SyncMemoryDeleteV1' });
const SyncMemoryAssetV1Schema = z
    .object({
    memoryId: z.uuidv4().describe('Memory ID'),
    assetId: z.uuidv4().describe('Asset ID'),
})
    .meta({ id: 'SyncMemoryAssetV1' });
const SyncMemoryAssetDeleteV1Schema = z
    .object({
    memoryId: z.uuidv4().describe('Memory ID'),
    assetId: z.uuidv4().describe('Asset ID'),
})
    .meta({ id: 'SyncMemoryAssetDeleteV1' });
const SyncStackV1Schema = z
    .object({
    id: z.uuidv4().describe('Stack ID'),
    createdAt: isoDatetimeToDate.describe('Created at'),
    updatedAt: isoDatetimeToDate.describe('Updated at'),
    primaryAssetId: z.uuidv4().describe('Primary asset ID'),
    ownerId: z.uuidv4().describe('Owner ID'),
})
    .meta({ id: 'SyncStackV1' });
const SyncStackDeleteV1Schema = z
    .object({ stackId: z.uuidv4().describe('Stack ID') })
    .meta({ id: 'SyncStackDeleteV1' });
const SyncPersonV1Schema = z
    .object({
    id: z.uuidv4().describe('Person ID'),
    createdAt: isoDatetimeToDate.describe('Created at'),
    updatedAt: isoDatetimeToDate.describe('Updated at'),
    ownerId: z.uuidv4().describe('Owner ID'),
    name: z.string().describe('Person name'),
    birthDate: isoDatetimeToDate.nullable().describe('Birth date'),
    isHidden: z.boolean().describe('Is hidden'),
    isFavorite: z.boolean().describe('Is favorite'),
    color: z.string().nullable().describe('Color'),
    faceAssetId: z.string().nullable().describe('Face asset ID'),
})
    .meta({ id: 'SyncPersonV1' });
const SyncPersonDeleteV1Schema = z
    .object({ personId: z.uuidv4().describe('Person ID') })
    .meta({ id: 'SyncPersonDeleteV1' });
const SyncAssetFaceV1Schema = z
    .object({
    id: z.uuidv4().describe('Asset face ID'),
    assetId: z.uuidv4().describe('Asset ID'),
    personId: z.string().nullable().describe('Person ID'),
    imageWidth: z.int().describe('Image width'),
    imageHeight: z.int().describe('Image height'),
    boundingBoxX1: z.int().describe('Bounding box X1'),
    boundingBoxY1: z.int().describe('Bounding box Y1'),
    boundingBoxX2: z.int().describe('Bounding box X2'),
    boundingBoxY2: z.int().describe('Bounding box Y2'),
    sourceType: z.string().describe('Source type'),
})
    .meta({ id: 'SyncAssetFaceV1' });
const SyncAssetFaceV3Schema = SyncAssetFaceV1Schema.extend({
    deletedAt: isoDatetimeToDate.nullable().describe('Face deleted at'),
    isVisible: z.boolean().describe('Is the face visible in the asset'),
}).meta({ id: 'SyncAssetFaceV3' });
const SyncAssetFaceDeleteV1Schema = z
    .object({ assetFaceId: z.uuidv4().describe('Asset face ID') })
    .meta({ id: 'SyncAssetFaceDeleteV1' });
const SyncUserMetadataV1Schema = z
    .object({
    userId: z.uuidv4().describe('User ID'),
    key: UserMetadataKeySchema,
    value: z.record(z.string(), z.unknown()).describe('User metadata value'),
})
    .meta({ id: 'SyncUserMetadataV1' });
const SyncUserMetadataDeleteV1Schema = z
    .object({
    userId: z.uuidv4().describe('User ID'),
    key: UserMetadataKeySchema,
})
    .meta({ id: 'SyncUserMetadataDeleteV1' });
const SyncAckV1Schema = z.object({}).meta({ id: 'SyncAckV1' });
const SyncResetV1Schema = z.object({}).meta({ id: 'SyncResetV1' });
const SyncCompleteV1Schema = z.object({}).meta({ id: 'SyncCompleteV1' });
let SyncMemoryV1 = class SyncMemoryV1 extends createZodDto(SyncMemoryV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncMemoryV1 = __decorate([
    ExtraModel()
], SyncMemoryV1);
let SyncMemoryV2 = class SyncMemoryV2 extends createZodDto(SyncMemoryV2Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncMemoryV2 = __decorate([
    ExtraModel()
], SyncMemoryV2);
let SyncMemoryDeleteV1 = class SyncMemoryDeleteV1 extends createZodDto(SyncMemoryDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncMemoryDeleteV1 = __decorate([
    ExtraModel()
], SyncMemoryDeleteV1);
let SyncMemoryAssetV1 = class SyncMemoryAssetV1 extends createZodDto(SyncMemoryAssetV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncMemoryAssetV1 = __decorate([
    ExtraModel()
], SyncMemoryAssetV1);
let SyncMemoryAssetDeleteV1 = class SyncMemoryAssetDeleteV1 extends createZodDto(SyncMemoryAssetDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncMemoryAssetDeleteV1 = __decorate([
    ExtraModel()
], SyncMemoryAssetDeleteV1);
const SyncAssetOcrV1Schema = z
    .object({
    id: z.uuidv4().describe('OCR entry ID'),
    assetId: z.uuidv4().describe('Asset ID'),
    x1: z.number().meta({ format: 'double' }).describe('Top-left X coordinate (normalized 0–1)'),
    y1: z.number().meta({ format: 'double' }).describe('Top-left Y coordinate (normalized 0–1)'),
    x2: z.number().meta({ format: 'double' }).describe('Top-right X coordinate (normalized 0–1)'),
    y2: z.number().meta({ format: 'double' }).describe('Top-right Y coordinate (normalized 0–1)'),
    x3: z.number().meta({ format: 'double' }).describe('Bottom-right X coordinate (normalized 0–1)'),
    y3: z.number().meta({ format: 'double' }).describe('Bottom-right Y coordinate (normalized 0–1)'),
    x4: z.number().meta({ format: 'double' }).describe('Bottom-left X coordinate (normalized 0–1)'),
    y4: z.number().meta({ format: 'double' }).describe('Bottom-left Y coordinate (normalized 0–1)'),
    boxScore: z.number().meta({ format: 'double' }).describe('Confidence score of the bounding box'),
    textScore: z.number().meta({ format: 'double' }).describe('Confidence score of the recognized text'),
    text: z.string().describe('Recognized text content'),
    isVisible: z.boolean().describe('Whether the OCR entry is visible'),
})
    .meta({ id: 'SyncAssetOcrV1' });
const SyncAssetOcrDeleteV1Schema = z
    .object({
    id: z.string().describe('Audit row ID of the deleted OCR entry'),
    assetId: z.string().describe('Original asset ID of the deleted OCR entry'),
    deletedAt: isoDatetimeToDate.describe('Timestamp when the OCR entry was deleted'),
})
    .meta({ id: 'SyncAssetOcrDeleteV1' });
let SyncAssetOcrV1 = class SyncAssetOcrV1 extends createZodDto(SyncAssetOcrV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetOcrV1 = __decorate([
    ExtraModel()
], SyncAssetOcrV1);
let SyncAssetOcrDeleteV1 = class SyncAssetOcrDeleteV1 extends createZodDto(SyncAssetOcrDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetOcrDeleteV1 = __decorate([
    ExtraModel()
], SyncAssetOcrDeleteV1);
let SyncStackV1 = class SyncStackV1 extends createZodDto(SyncStackV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncStackV1 = __decorate([
    ExtraModel()
], SyncStackV1);
let SyncStackDeleteV1 = class SyncStackDeleteV1 extends createZodDto(SyncStackDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncStackDeleteV1 = __decorate([
    ExtraModel()
], SyncStackDeleteV1);
let SyncPersonV1 = class SyncPersonV1 extends createZodDto(SyncPersonV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncPersonV1 = __decorate([
    ExtraModel()
], SyncPersonV1);
let SyncPersonDeleteV1 = class SyncPersonDeleteV1 extends createZodDto(SyncPersonDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncPersonDeleteV1 = __decorate([
    ExtraModel()
], SyncPersonDeleteV1);
let SyncAssetFaceV1 = class SyncAssetFaceV1 extends createZodDto(SyncAssetFaceV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetFaceV1 = __decorate([
    ExtraModel()
], SyncAssetFaceV1);
let SyncAssetFaceV3 = class SyncAssetFaceV3 extends createZodDto(SyncAssetFaceV3Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetFaceV3 = __decorate([
    ExtraModel()
], SyncAssetFaceV3);
let SyncAssetFaceDeleteV1 = class SyncAssetFaceDeleteV1 extends createZodDto(SyncAssetFaceDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAssetFaceDeleteV1 = __decorate([
    ExtraModel()
], SyncAssetFaceDeleteV1);
let SyncUserMetadataV1 = class SyncUserMetadataV1 extends createZodDto(SyncUserMetadataV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncUserMetadataV1 = __decorate([
    ExtraModel()
], SyncUserMetadataV1);
let SyncUserMetadataDeleteV1 = class SyncUserMetadataDeleteV1 extends createZodDto(SyncUserMetadataDeleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncUserMetadataDeleteV1 = __decorate([
    ExtraModel()
], SyncUserMetadataDeleteV1);
let SyncAckV1 = class SyncAckV1 extends createZodDto(SyncAckV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncAckV1 = __decorate([
    ExtraModel()
], SyncAckV1);
let SyncResetV1 = class SyncResetV1 extends createZodDto(SyncResetV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncResetV1 = __decorate([
    ExtraModel()
], SyncResetV1);
let SyncCompleteV1 = class SyncCompleteV1 extends createZodDto(SyncCompleteV1Schema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
};
SyncCompleteV1 = __decorate([
    ExtraModel()
], SyncCompleteV1);
const SyncStreamSchema = z
    .object({
    types: z.array(SyncRequestTypeSchema).describe('Sync request types'),
    reset: z.boolean().optional().describe('Reset sync state'),
})
    .meta({ id: 'SyncStreamDto' });
const SyncAckSchema = z
    .object({
    type: SyncEntityTypeSchema,
    ack: z.string().describe('Acknowledgment ID'),
})
    .meta({ id: 'SyncAckDto' });
const SyncAckSetSchema = z
    .object({
    acks: z.array(z.string()).max(1000).describe('Acknowledgment IDs (max 1000)'),
})
    .meta({ id: 'SyncAckSetDto' });
const SyncAckDeleteSchema = z
    .object({
    types: z.array(SyncEntityTypeSchema).optional().describe('Sync entity types to delete acks for'),
})
    .meta({ id: 'SyncAckDeleteDto' });
export class SyncStreamDto extends createZodDto(SyncStreamSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class SyncAckDto extends createZodDto(SyncAckSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class SyncAckSetDto extends createZodDto(SyncAckSetSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class SyncAckDeleteDto extends createZodDto(SyncAckDeleteSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=sync.dto.js.map
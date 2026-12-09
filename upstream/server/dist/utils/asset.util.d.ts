import { AssetFile } from "../database.js";
import { BulkIdResponseDto } from "../dtos/asset-ids.response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { AssetFileType, AssetType, AssetVisibility, Permission } from "../enum.js";
import { AuthRequest } from "../middleware/auth.guard.js";
import { AccessRepository } from "../repositories/access.repository.js";
import { AssetRepository } from "../repositories/asset.repository.js";
import { EventRepository } from "../repositories/event.repository.js";
import { PartnerRepository } from "../repositories/partner.repository.js";
import type { IBulkAsset, ImmichFile, UploadFile, UploadRequest } from "../types.js";
export declare const getAssetFile: (files: AssetFile[], type: AssetFileType, { isEdited }: {
    isEdited: boolean;
}) => AssetFile | undefined;
export declare const getAssetFiles: (files: AssetFile[]) => {
    fullsizeFile: AssetFile | undefined;
    previewFile: AssetFile | undefined;
    thumbnailFile: AssetFile | undefined;
    sidecarFile: AssetFile | undefined;
    editedFullsizeFile: AssetFile | undefined;
    editedPreviewFile: AssetFile | undefined;
    editedThumbnailFile: AssetFile | undefined;
    encodedVideoFile: AssetFile | undefined;
};
export declare const addAssets: (auth: AuthDto, repositories: {
    access: AccessRepository;
    bulk: IBulkAsset;
}, dto: {
    parentId: string;
    assetIds: string[];
    permission: Permission;
}) => Promise<BulkIdResponseDto[]>;
export declare const removeAssets: (auth: AuthDto, repositories: {
    access: AccessRepository;
    bulk: IBulkAsset;
}, dto: {
    parentId: string;
    assetIds: string[];
    canAlwaysRemove: Permission;
}) => Promise<BulkIdResponseDto[]>;
export type PartnerIdOptions = {
    userId: string;
    repository: PartnerRepository;
    timelineEnabled?: boolean;
};
export declare const getMyPartnerIds: ({ userId, repository, timelineEnabled }: PartnerIdOptions) => Promise<string[]>;
export type AssetHookRepositories = {
    asset: AssetRepository;
    event: EventRepository;
};
export declare const onBeforeLink: ({ asset: assetRepository, event: eventRepository }: AssetHookRepositories, { userId, livePhotoVideoId }: {
    userId: string;
    livePhotoVideoId: string;
}) => Promise<void>;
export declare const onBeforeUnlink: ({ asset: assetRepository }: AssetHookRepositories, { livePhotoVideoId }: {
    livePhotoVideoId: string;
}) => Promise<{
    id: string;
    type: AssetType;
    createdAt: Date;
    fileCreatedAt: Date;
    localDateTime: Date;
    updatedAt: Date;
    ownerId: string;
    updateId: string;
    width: number | null;
    height: number | null;
    visibility: AssetVisibility;
    originalPath: string;
    fileModifiedAt: Date;
    isFavorite: boolean;
    duration: number | null;
    checksum: Buffer<ArrayBufferLike>;
    checksumAlgorithm: import("../enum.js").ChecksumAlgorithm;
    livePhotoVideoId: string | null;
    originalFileName: string;
    thumbhash: Buffer<ArrayBufferLike> | null;
    isOffline: boolean;
    libraryId: string | null;
    isExternal: boolean;
    deletedAt: Date | null;
    stackId: string | null;
    duplicateId: string | null;
    status: import("../enum.js").AssetStatus;
    isEdited: boolean;
    exifInfo?: import("kysely").ShallowDehydrateObject<{
        description: string;
        rating: number | null;
        updatedAt: Date;
        updateId: string;
        colorspace: string | null;
        tags: string[] | null;
        assetId: string;
        make: string | null;
        model: string | null;
        exifImageWidth: number | null;
        exifImageHeight: number | null;
        fileSizeInByte: number | null;
        orientation: string | null;
        dateTimeOriginal: Date | null;
        modifyDate: Date | null;
        lensModel: string | null;
        fNumber: number | null;
        focalLength: number | null;
        iso: number | null;
        latitude: number | null;
        longitude: number | null;
        city: string | null;
        state: string | null;
        country: string | null;
        fps: number | null;
        exposureTime: string | null;
        livePhotoCID: string | null;
        timeZone: string | null;
        projectionType: string | null;
        profileDescription: string | null;
        bitsPerSample: number | null;
        autoStackId: string | null;
        lockedProperties: ("description" | "rating" | "tags" | "dateTimeOriginal" | "latitude" | "longitude" | "timeZone")[] | null;
    }> | null | undefined;
    faces?: {
        id: string;
        updatedAt: string;
        ownerId: string;
        updateId: string;
        deletedAt: string | null;
        assetId: string;
        isVisible: boolean;
        personGroupId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: import("../enum.js").SourceType;
        assetVisibility: AssetVisibility;
        assetDeletedAt: string | null;
    }[] | undefined;
    library?: {
        id: string;
        createdAt: string;
        name: string;
        updatedAt: string;
        ownerId: string;
        updateId: string;
        deletedAt: string | null;
        importPaths: string[];
        exclusionPatterns: string[];
        refreshedAt: string | null;
    } | null | undefined;
    owner?: {
        id: string;
        name: string;
        email: string;
        avatarColor: import("kysely").ExtractColumnType<import("../schema/index.js").DB, "asset" | "user", "avatarColor">;
        profileImagePath: string;
        profileChangedAt: string;
    } | null | undefined;
    smartSearch?: {
        assetId: string | null;
        embedding: string | null;
    } | null | undefined;
    stack?: import("../database.js").Stack | null | undefined;
    files?: {
        id: string;
        path: string;
        type: AssetFileType;
        isEdited: boolean;
    }[] | undefined;
    tags?: {
        id: string;
        value: string;
        createdAt: string;
        updatedAt: string;
        color: string | null;
        parentId: string | null;
    }[] | undefined;
    edits?: ({
        action: import("../dtos/editing.dto.js").AssetEditAction.Crop;
        parameters: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
    } | {
        action: import("../dtos/editing.dto.js").AssetEditAction.Rotate;
        parameters: {
            angle: number;
        };
    } | {
        action: import("../dtos/editing.dto.js").AssetEditAction.Mirror;
        parameters: {
            axis: "horizontal" | "vertical";
        };
    })[] | undefined;
} | null>;
export declare const onAfterUnlink: ({ asset: assetRepository, event: eventRepository }: AssetHookRepositories, { userId, livePhotoVideoId, visibility }: {
    userId: string;
    livePhotoVideoId: string;
    visibility: AssetVisibility;
}) => Promise<void>;
export declare function mapToUploadFile(file: ImmichFile): UploadFile;
export declare const asUploadRequest: (request: AuthRequest, file: Express.Multer.File) => UploadRequest;
export declare const getDimensions: ({ exifImageHeight: height, exifImageWidth: width, orientation, }: {
    exifImageHeight: number | null;
    exifImageWidth: number | null;
    orientation: string | null;
}) => {
    width: number;
    height: number;
};
export declare const isPanorama: (asset: {
    projectionType: string | null;
    originalFileName: string;
}) => boolean;

import { type Insertable, type Kysely, type Selectable, type ShallowDehydrateObject, type Updateable } from 'kysely';
import { LockableProperty, Stack } from "../database.js";
import { type AuthDto } from "../dtos/auth.dto.js";
import { AssetFileType, AssetOrder, AssetOrderBy, AssetStatus, AssetType, AssetVisibility, CalendarHeatmapType } from "../enum.js";
import { DB } from "../schema/index.js";
import { AssetAudioTable, AssetKeyframeTable, AssetVideoTable } from "../schema/tables/asset-av.table.js";
import { AssetExifTable } from "../schema/tables/asset-exif.table.js";
import { AssetFileTable } from "../schema/tables/asset-file.table.js";
import { AssetJobStatusTable } from "../schema/tables/asset-job-status.table.js";
import { AssetMetadataTable } from "../schema/tables/asset-metadata.table.js";
import { AssetTable } from "../schema/tables/asset.table.js";
export type AssetStats = Record<AssetType, number>;
export interface BoundingBox {
    west: number;
    south: number;
    east: number;
    north: number;
}
interface AssetStatsOptions {
    isFavorite?: boolean;
    isTrashed?: boolean;
    visibility?: AssetVisibility;
}
interface LivePhotoSearchOptions {
    ownerId: string;
    libraryId?: string | null;
    livePhotoCID: string;
    otherAssetId: string;
    type: AssetType;
}
interface AssetBuilderOptions {
    isFavorite?: boolean;
    isTrashed?: boolean;
    isDuplicate?: boolean;
    albumId?: string;
    tagId?: string;
    personId?: string;
    userIds?: string[];
    withStacked?: boolean;
    exifInfo?: boolean;
    status?: AssetStatus;
    assetType?: AssetType;
    visibility?: AssetVisibility;
    withCoordinates?: boolean;
    bbox?: BoundingBox;
}
export interface TimeBucketOptions extends AssetBuilderOptions {
    order?: AssetOrder;
    orderBy?: AssetOrderBy;
}
export interface TimeBucketItem {
    timeBucket: string;
    count: number;
}
export interface YearMonthDay {
    day: number;
    month: number;
    year: number;
}
interface AssetExploreFieldOptions {
    maxFields: number;
    minAssetsPerField: number;
}
interface AssetGetByChecksumOptions {
    ownerId: string;
    checksum: Buffer;
    libraryId?: string;
}
interface GetByIdsRelations {
    exifInfo?: boolean;
    faces?: {
        person?: boolean;
        withDeleted?: boolean;
        viewingUserId?: string;
    };
    files?: boolean;
    library?: boolean;
    owner?: boolean;
    smartSearch?: boolean;
    stack?: {
        assets?: boolean;
    };
    tags?: boolean;
    edits?: boolean;
}
type UpsertExifOptions = {
    exif: Insertable<AssetExifTable>;
    audio?: Insertable<AssetAudioTable>;
    video?: Insertable<AssetVideoTable>;
    keyframes?: Insertable<AssetKeyframeTable>;
    lockedPropertiesBehavior: 'override' | 'append' | 'skip';
};
export declare class AssetRepository {
    private db;
    constructor(db: Kysely<DB>);
    upsertExif({ exif, audio, video, keyframes, lockedPropertiesBehavior }: UpsertExifOptions): Promise<void>;
    updateAllExif(ids: string[], options: Updateable<AssetExifTable>): Promise<void>;
    updateDateTimeOriginal(ids: string[], delta?: number, timeZone?: string): Promise<{
        assetId: string;
        dateTimeOriginal: Date | null;
        timeZone: string | null;
    }[]>;
    unlockProperties(assetId: string, properties: LockableProperty[]): Promise<import("kysely").UpdateResult[]>;
    upsertJobStatus(...jobStatus: Insertable<AssetJobStatusTable>[]): Promise<void>;
    getMetadata(assetId: string): Promise<{
        key: string;
        updatedAt: Date;
        value: Record<string, unknown>;
    }[]>;
    upsertMetadata(id: string, items: Array<{
        key: string;
        value: Record<string, unknown>;
    }>): never[] | Promise<{
        key: string;
        updatedAt: Date;
        value: Record<string, unknown>;
    }[]>;
    upsertBulkMetadata(items: Insertable<AssetMetadataTable>[]): Promise<{
        key: string;
        updatedAt: Date;
        value: Record<string, unknown>;
        assetId: string;
    }[]>;
    getMetadataByKey(assetId: string, key: string): Promise<{
        key: string;
        updatedAt: Date;
        value: Record<string, unknown>;
    } | undefined>;
    deleteMetadataByKey(id: string, key: string): Promise<void>;
    deleteBulkMetadata(items: Array<{
        assetId: string;
        key: string;
    }>): Promise<void>;
    create(asset: Insertable<AssetTable>): Promise<{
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
        status: AssetStatus;
        isEdited: boolean;
    }>;
    createAll(assets: Insertable<AssetTable>[]): Promise<string[]>;
    getByDayOfYear(ownerIds: string[], { year, day, month }: YearMonthDay): Promise<{
        year: number;
        assets: {
            id: string;
            localDateTime: string;
        }[];
    }[]>;
    getByIds(ids: string[]): Promise<{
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
        status: AssetStatus;
        isEdited: boolean;
    }[]>;
    getByIdsWithAllRelationsButStacks(ids: string[], viewingUserId?: string): Promise<{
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
        status: AssetStatus;
        isEdited: boolean;
        faces: {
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[];
        tags: {
            id: string;
            value: string;
            createdAt: string;
            updatedAt: string;
            color: string | null;
            parentId: string | null;
        }[];
        exifInfo: ShallowDehydrateObject<{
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
        }> | null;
    }[]>;
    deleteAll(ownerId: string): Promise<void>;
    getByLibraryIdAndOriginalPath(libraryId: string, originalPath: string): Promise<{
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
        status: AssetStatus;
        isEdited: boolean;
    } | undefined>;
    getLivePhotoCount(motionId: string): Promise<number>;
    getFileSamples(): Promise<{
        path: string;
        assetId: string;
    }[]>;
    getForCopy(id: string): Promise<{
        id: string;
        originalPath: string;
        isFavorite: boolean;
        stackId: string | null;
        files: {
            id: string;
            path: string;
            type: AssetFileType;
            isEdited: boolean;
        }[];
    } | undefined>;
    getById(id: string, { exifInfo, faces, files, library, owner, smartSearch, stack, tags, edits }?: GetByIdsRelations): Promise<{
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
        status: AssetStatus;
        isEdited: boolean;
        exifInfo?: ShallowDehydrateObject<{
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
            avatarColor: import("kysely").ExtractColumnType<DB, "asset" | "user", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        } | null | undefined;
        smartSearch?: {
            assetId: string | null;
            embedding: string | null;
        } | null | undefined;
        stack?: Stack | null | undefined;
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
    } | undefined>;
    updateAll(ids: string[], options: Updateable<AssetTable>): Promise<void>;
    updateByLibraryId(libraryId: string, options: Updateable<AssetTable>): Promise<void>;
    update(asset: Updateable<AssetTable> & {
        id: string;
    }): Promise<{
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
        status: AssetStatus;
        isEdited: boolean;
        exifInfo?: ShallowDehydrateObject<{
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
            avatarColor: import("kysely").ExtractColumnType<DB, "asset" | "user", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        } | null | undefined;
        smartSearch?: {
            assetId: string | null;
            embedding: string | null;
        } | null | undefined;
        stack?: Stack | null | undefined;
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
    } | {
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
        status: AssetStatus;
        isEdited: boolean;
        exifInfo: ShallowDehydrateObject<{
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
        }> | null;
        faces: {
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
        }[];
        edits: ({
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
        })[];
    } | undefined>;
    remove(asset: {
        id: string;
    }): Promise<void>;
    getByChecksum({ ownerId, libraryId, checksum }: AssetGetByChecksumOptions): Promise<{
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
        status: AssetStatus;
        isEdited: boolean;
    } | undefined>;
    getByChecksums(userId: string, checksums: Buffer[]): Promise<{
        id: string;
        checksum: Buffer<ArrayBufferLike>;
        deletedAt: Date | null;
    }[]>;
    getUploadAssetIdByChecksum(ownerId: string, checksum: Buffer): Promise<string | undefined>;
    findLivePhotoMatch(options: LivePhotoSearchOptions): Promise<{
        id: string;
        ownerId: string;
    } | undefined>;
    getStatistics(ownerId: string, { visibility, isFavorite, isTrashed }: AssetStatsOptions): Promise<AssetStats>;
    getCalendarHeatmap(ownerId: string, dto: {
        from: Date;
        to: Date;
        type: CalendarHeatmapType;
    }): Promise<{
        date: Date;
        count: number;
    }[]>;
    getTimeBuckets(options: TimeBucketOptions, auth: AuthDto): Promise<TimeBucketItem[]>;
    getTimeBucket(timeBucket: string, options: TimeBucketOptions, auth: AuthDto): Promise<{
        assets: string;
    }>;
    getAssetIdByCity(ownerId: string, { minAssetsPerField, maxFields }: AssetExploreFieldOptions): Promise<{
        fieldName: string;
        items: {
            value: string;
            data: string;
        }[];
    }>;
    getRecentlyCreatedAssetIds(ownerId: string, maxAssets: number): Promise<{
        fieldName: string;
        items: {
            data: string;
            value: Date;
        }[];
    }>;
    upsertFile(file: Pick<Insertable<AssetFileTable>, 'assetId' | 'path' | 'type' | 'isEdited' | 'isProgressive' | 'isTransparent'>): Promise<void>;
    upsertFiles(files: Pick<Insertable<AssetFileTable>, 'assetId' | 'path' | 'type' | 'isEdited' | 'isProgressive' | 'isTransparent'>[]): Promise<void>;
    deleteFile({ assetId, type, edited, }: {
        assetId: string;
        type: AssetFileType;
        edited?: boolean;
    }): Promise<void>;
    deleteFiles(files: Pick<Selectable<AssetFileTable>, 'id'>[]): Promise<void>;
    detectOfflineExternalAssets(libraryId: string, isInLibrary: (originalPath: string) => boolean): Promise<number>;
    filterNewExternalAssetPaths(libraryId: string, paths: string[]): Promise<string[]>;
    getLibraryAssetCount(libraryId: string): Promise<number>;
    private buildGetForOriginal;
    getForOriginal(id: string, isEdited: boolean): Promise<{
        id: string;
        originalFileName: string;
        editedPath?: string | null | undefined;
        originalPath: string;
    }>;
    getForOriginals(ids: string[], isEdited: boolean): Promise<{
        id: string;
        originalFileName: string;
        editedPath?: string | null | undefined;
        originalPath: string;
    }[]>;
    getForThumbnail(id: string, type: AssetFileType, isEdited: boolean): Promise<{
        originalPath: string;
        originalFileName: string;
        path: string | null;
    }>;
    getForVideo(id: string): Promise<{
        originalPath: string;
        encodedVideoPath: string | null;
    } | undefined>;
    getForOcr(id: string): Promise<{
        edits: ({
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
        })[];
        exifImageWidth: number | null;
        exifImageHeight: number | null;
        orientation: string | null;
    } | undefined>;
    getForEdit(id: string): Promise<{
        type: AssetType;
        originalPath: string;
        livePhotoVideoId: string | null;
        originalFileName: string;
        exifImageWidth: number | null;
        exifImageHeight: number | null;
        orientation: string | null;
        projectionType: string | null;
    } | undefined>;
    getForMetadataExtractionTags(id: string): Promise<{
        tags: string[] | null;
    } | undefined>;
    getForFaces(id: string): Promise<{
        exifImageWidth: number | null;
        exifImageHeight: number | null;
        orientation: string | null;
        edits: ({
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
        })[];
    }>;
    getForUpdateTags(id: string): Promise<{
        tags: {
            value: string;
        }[];
    }>;
}
export {};

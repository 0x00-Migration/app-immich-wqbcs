import { type Kysely } from 'kysely';
import { MemoryType } from "../enum.js";
import { DB } from "../schema/index.js";
import type { SyncAck } from "../types.js";
export type SyncBackfillOptions = {
    nowId: string;
    afterUpdateId?: string;
    beforeUpdateId: string;
};
export type SyncCreatedAfterOptions = {
    nowId: string;
    userId: string;
    afterCreateId?: string;
};
export type SyncQueryOptions = {
    nowId: string;
    userId: string;
    ack?: SyncAck;
};
export declare class SyncRepository {
    private db;
    album: AlbumSync;
    albumAsset: AlbumAssetSync;
    albumAssetExif: AlbumAssetExifSync;
    albumToAsset: AlbumToAssetSync;
    albumUser: AlbumUserSync;
    asset: AssetSync;
    assetExif: AssetExifSync;
    assetEdit: AssetEditSync;
    assetFace: AssetFaceSync;
    assetMetadata: AssetMetadataSync;
    assetOcr: AssetOcrSync;
    authUser: AuthUserSync;
    memory: MemorySync;
    memoryToAsset: MemoryToAssetSync;
    partner: PartnerSync;
    partnerAsset: PartnerAssetsSync;
    partnerAssetExif: PartnerAssetExifsSync;
    partnerStack: PartnerStackSync;
    person: PersonSync;
    personGroup: PersonGroupSync;
    stack: StackSync;
    user: UserSync;
    userMetadata: UserMetadataSync;
    constructor(db: Kysely<DB>);
}
export declare class BaseSync {
    protected db: Kysely<DB>;
    constructor(db: Kysely<DB>);
    protected backfillQuery<T extends keyof DB>(t: T, { nowId, beforeUpdateId, afterUpdateId }: SyncBackfillOptions): import("kysely").SelectQueryBuilder<import("kysely").DrainOuterGeneric<{ [C in keyof DB | T]: C extends T ? import("kysely").AliasedDynamicTableBuilder<T, T> extends infer T_1 ? T_1 extends import("kysely").AliasedDynamicTableBuilder<T, T> ? T_1 extends C ? T_1 extends keyof DB ? DB[T_1] : never : T_1 extends import("kysely").AliasedExpression<infer O, infer QA extends string> ? QA extends C ? O : never : T_1 extends (qb: any) => import("kysely").AliasedExpression<infer O_1, infer QA_1> ? QA_1 extends C ? O_1 : never : T_1 extends import("kysely").AliasedDynamicTableBuilder<infer T_2 extends string, infer DA extends string> ? DA extends C ? T_2 extends keyof DB ? DB[T_2] : never : never : never : never : never : C extends keyof DB ? DB[C] : never; }>, import("kysely").DrainOuterGeneric<T>, Partial<Omit<unknown, never>>>;
    protected auditQuery<T extends keyof DB>(t: T, { nowId, ack }: SyncQueryOptions): import("kysely").SelectQueryBuilder<import("kysely").DrainOuterGeneric<{ [C in keyof DB | T]: C extends T ? import("kysely").AliasedDynamicTableBuilder<T, T> extends infer T_1 ? T_1 extends import("kysely").AliasedDynamicTableBuilder<T, T> ? T_1 extends C ? T_1 extends keyof DB ? DB[T_1] : never : T_1 extends import("kysely").AliasedExpression<infer O, infer QA extends string> ? QA extends C ? O : never : T_1 extends (qb: any) => import("kysely").AliasedExpression<infer O_1, infer QA_1> ? QA_1 extends C ? O_1 : never : T_1 extends import("kysely").AliasedDynamicTableBuilder<infer T_2 extends string, infer DA extends string> ? DA extends C ? T_2 extends keyof DB ? DB[T_2] : never : never : never : never : never : C extends keyof DB ? DB[C] : never; }>, import("kysely").DrainOuterGeneric<T>, Partial<Omit<unknown, never>>>;
    protected auditCleanup<T extends keyof DB>(t: T, days: number): Promise<import("kysely").DeleteResult[]>;
    protected upsertQuery<T extends keyof DB>(t: T, { nowId, ack }: SyncQueryOptions): import("kysely").SelectQueryBuilder<import("kysely").DrainOuterGeneric<{ [C in keyof DB | T]: C extends T ? import("kysely").AliasedDynamicTableBuilder<T, T> extends infer T_1 ? T_1 extends import("kysely").AliasedDynamicTableBuilder<T, T> ? T_1 extends C ? T_1 extends keyof DB ? DB[T_1] : never : T_1 extends import("kysely").AliasedExpression<infer O, infer QA extends string> ? QA extends C ? O : never : T_1 extends (qb: any) => import("kysely").AliasedExpression<infer O_1, infer QA_1> ? QA_1 extends C ? O_1 : never : T_1 extends import("kysely").AliasedDynamicTableBuilder<infer T_2 extends string, infer DA extends string> ? DA extends C ? T_2 extends keyof DB ? DB[T_2] : never : never : never : never : never : C extends keyof DB ? DB[C] : never; }>, import("kysely").DrainOuterGeneric<T>, Partial<Omit<unknown, never>>>;
}
declare class AlbumSync extends BaseSync {
    getCreatedAfter({ nowId, userId, afterCreateId }: SyncCreatedAfterOptions): Promise<{
        createId: string;
        id: string;
    }[]>;
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        albumId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        order: import("../enum.js").AssetOrder;
        isActivityEnabled: boolean;
        name: string;
        thumbnailAssetId: string | null;
    }>;
    getAlbumUsers(albumId: string): Promise<{
        userId: string;
        role: import("../enum.js").AlbumUserRole;
    }[]>;
}
declare class AlbumAssetSync extends BaseSync {
    getBackfill(options: SyncBackfillOptions, albumId: string, userId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        type: import("../enum.js").AssetType;
        createdAt: Date;
        fileCreatedAt: Date;
        localDateTime: Date;
        ownerId: string;
        width: number | null;
        height: number | null;
        visibility: import("../enum.js").AssetVisibility;
        fileModifiedAt: Date;
        duration: number | null;
        checksum: Buffer<ArrayBufferLike>;
        livePhotoVideoId: string | null;
        originalFileName: string;
        thumbhash: Buffer<ArrayBufferLike> | null;
        libraryId: string | null;
        deletedAt: Date | null;
        stackId: string | null;
        isEdited: boolean;
    } & {
        isFavorite: boolean;
    } & {
        updateId: string;
    }>;
    getUpdates(options: SyncQueryOptions, albumToAssetAck: SyncAck): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        type: import("../enum.js").AssetType;
        createdAt: Date;
        fileCreatedAt: Date;
        localDateTime: Date;
        ownerId: string;
        width: number | null;
        height: number | null;
        visibility: import("../enum.js").AssetVisibility;
        fileModifiedAt: Date;
        duration: number | null;
        checksum: Buffer<ArrayBufferLike>;
        livePhotoVideoId: string | null;
        originalFileName: string;
        thumbhash: Buffer<ArrayBufferLike> | null;
        libraryId: string | null;
        deletedAt: Date | null;
        stackId: string | null;
        isEdited: boolean;
    } & {
        isFavorite: boolean;
    } & {
        updateId: string;
    }>;
    getCreates(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        updateId: string;
    } & {
        id: string;
        type: import("../enum.js").AssetType;
        createdAt: Date;
        fileCreatedAt: Date;
        localDateTime: Date;
        ownerId: string;
        width: number | null;
        height: number | null;
        visibility: import("../enum.js").AssetVisibility;
        fileModifiedAt: Date;
        duration: number | null;
        checksum: Buffer<ArrayBufferLike>;
        livePhotoVideoId: string | null;
        originalFileName: string;
        thumbhash: Buffer<ArrayBufferLike> | null;
        libraryId: string | null;
        deletedAt: Date | null;
        stackId: string | null;
        isEdited: boolean;
    } & {
        isFavorite: boolean;
    }>;
}
declare class AlbumAssetExifSync extends BaseSync {
    getBackfill(options: SyncBackfillOptions, albumId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        assetId: string;
        description: string;
        rating: number | null;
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
        timeZone: string | null;
        projectionType: string | null;
        profileDescription: string | null;
    } & {
        updateId: string;
    }>;
    getUpdates(options: SyncQueryOptions, albumToAssetAck: SyncAck): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        assetId: string;
        description: string;
        rating: number | null;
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
        timeZone: string | null;
        projectionType: string | null;
        profileDescription: string | null;
    } & {
        updateId: string;
    }>;
    getCreates(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        updateId: string;
    } & {
        assetId: string;
        description: string;
        rating: number | null;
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
        timeZone: string | null;
        projectionType: string | null;
        profileDescription: string | null;
    }>;
}
declare class AlbumToAssetSync extends BaseSync {
    getBackfill(options: SyncBackfillOptions, albumId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        updateId: string;
        assetId: string;
        albumId: string;
    }>;
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
        albumId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        updateId: string;
        assetId: string;
        albumId: string;
    }>;
}
declare class AlbumUserSync extends BaseSync {
    getBackfill(options: SyncBackfillOptions, albumId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        albumId: string;
        userId: string;
        role: import("../enum.js").AlbumUserRole;
    } & {
        updateId: string;
    }>;
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        userId: string;
        albumId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        albumId: string;
        userId: string;
        role: import("../enum.js").AlbumUserRole;
    } & {
        updateId: string;
    }>;
}
declare class AssetSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        type: import("../enum.js").AssetType;
        createdAt: Date;
        fileCreatedAt: Date;
        localDateTime: Date;
        ownerId: string;
        width: number | null;
        height: number | null;
        visibility: import("../enum.js").AssetVisibility;
        fileModifiedAt: Date;
        isFavorite: boolean;
        duration: number | null;
        checksum: Buffer<ArrayBufferLike>;
        livePhotoVideoId: string | null;
        originalFileName: string;
        thumbhash: Buffer<ArrayBufferLike> | null;
        libraryId: string | null;
        deletedAt: Date | null;
        stackId: string | null;
        isEdited: boolean;
    } & {
        updateId: string;
    }>;
}
declare class AuthUserSync extends BaseSync {
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        name: string;
        updateId: string;
        email: string;
        deletedAt: Date | null;
        avatarColor: import("../enum.js").UserAvatarColor | null;
        profileImagePath: string;
        profileChangedAt: Date;
    } & {
        isAdmin: boolean;
        oauthId: string | null;
        storageLabel: string | null;
        quotaSizeInBytes: number | null;
        quotaUsageInBytes: number;
        pinCode: string | null;
    }>;
}
declare class PersonSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        personId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        isHidden: boolean;
        faceAssetId: string | null;
        id: string;
    }>;
}
declare class PersonGroupSync extends BaseSync {
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
}
declare class AssetFaceSync extends BaseSync {
    getDeletesV2(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        assetFaceId: string;
        id: string;
    }>;
    getDeletesV3(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        assetFaceId: string;
        id: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpsertsV2(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
        personId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: import("../enum.js").SourceType;
        isVisible: boolean;
        deletedAt: Date | null;
    } & {
        updateId: string;
    }>;
    getUpsertsV3(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
        personId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: import("../enum.js").SourceType;
        isVisible: boolean;
        deletedAt: Date | null;
    } & {
        updateId: string;
    }>;
}
declare class AssetExifSync extends BaseSync {
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        assetId: string;
        description: string;
        rating: number | null;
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
        timeZone: string | null;
        projectionType: string | null;
        profileDescription: string | null;
    } & {
        updateId: string;
    }>;
}
declare class AssetEditSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        editId: string;
        id: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
        sequence: number;
        action: import("../dtos/editing.dto.js").AssetEditAction;
        parameters: {
            x: number;
            y: number;
            width: number;
            height: number;
        } | {
            angle: number;
        } | {
            axis: "horizontal" | "vertical";
        };
        updateId: string;
    }>;
}
declare class MemorySync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        memoryId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        type: MemoryType;
        createdAt: Date;
        updatedAt: Date;
        ownerId: string;
        data: Record<string, unknown>;
        deletedAt: Date | null;
        isSaved: boolean;
        memoryAt: Date;
        seenAt: Date | null;
        showAt: Date | null;
        hideAt: Date | null;
    } & {
        updateId: string;
    }>;
}
declare class MemoryToAssetSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
        memoryId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpsertsV1(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        memoryId: string;
        assetId: string;
    } & {
        updateId: string;
    }>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        memoryId: string;
        assetId: string;
    } & {
        updateId: string;
    }>;
}
declare class PartnerSync extends BaseSync {
    getCreatedAfter({ nowId, userId, afterCreateId }: SyncCreatedAfterOptions): Promise<{
        sharedById: string;
        createId: string;
    }[]>;
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        sharedById: string;
        sharedWithId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        updateId: string;
        sharedById: string;
        sharedWithId: string;
        inTimeline: boolean;
    }>;
}
declare class PartnerAssetsSync extends BaseSync {
    getBackfill(options: SyncBackfillOptions, partnerId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        type: import("../enum.js").AssetType;
        createdAt: Date;
        fileCreatedAt: Date;
        localDateTime: Date;
        ownerId: string;
        width: number | null;
        height: number | null;
        visibility: import("../enum.js").AssetVisibility;
        fileModifiedAt: Date;
        duration: number | null;
        checksum: Buffer<ArrayBufferLike>;
        livePhotoVideoId: string | null;
        originalFileName: string;
        thumbhash: Buffer<ArrayBufferLike> | null;
        libraryId: string | null;
        deletedAt: Date | null;
        stackId: string | null;
        isEdited: boolean;
    } & {
        isFavorite: boolean;
    } & {
        updateId: string;
    }>;
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
    }>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        type: import("../enum.js").AssetType;
        createdAt: Date;
        fileCreatedAt: Date;
        localDateTime: Date;
        ownerId: string;
        width: number | null;
        height: number | null;
        visibility: import("../enum.js").AssetVisibility;
        fileModifiedAt: Date;
        duration: number | null;
        checksum: Buffer<ArrayBufferLike>;
        livePhotoVideoId: string | null;
        originalFileName: string;
        thumbhash: Buffer<ArrayBufferLike> | null;
        libraryId: string | null;
        deletedAt: Date | null;
        stackId: string | null;
        isEdited: boolean;
    } & {
        isFavorite: boolean;
    } & {
        updateId: string;
    }>;
}
declare class PartnerAssetExifsSync extends BaseSync {
    getBackfill(options: SyncBackfillOptions, partnerId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        assetId: string;
        description: string;
        rating: number | null;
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
        timeZone: string | null;
        projectionType: string | null;
        profileDescription: string | null;
    } & {
        updateId: string;
    }>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        assetId: string;
        description: string;
        rating: number | null;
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
        timeZone: string | null;
        projectionType: string | null;
        profileDescription: string | null;
    } & {
        updateId: string;
    }>;
}
declare class StackSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        stackId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        primaryAssetId: string;
        ownerId: string;
    } & {
        updateId: string;
    }>;
}
declare class PartnerStackSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        stackId: string;
    }>;
    getBackfill(options: SyncBackfillOptions, partnerId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        primaryAssetId: string;
        ownerId: string;
    } & {
        updateId: string;
    }>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        primaryAssetId: string;
        ownerId: string;
    } & {
        updateId: string;
    }>;
}
declare class UserSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        userId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        name: string;
        updateId: string;
        email: string;
        deletedAt: Date | null;
        avatarColor: import("../enum.js").UserAvatarColor | null;
        profileImagePath: string;
        profileChangedAt: Date;
    }>;
}
declare class UserMetadataSync extends BaseSync {
    getDeletes(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        key: import("../enum.js").UserMetadataKey;
        userId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        key: import("../enum.js").UserMetadataKey;
        updateId: string;
        value: {
            albums?: {
                defaultAssetOrder?: import("../enum.js").AssetOrder | undefined;
            } | undefined;
            folders?: {
                enabled?: boolean | undefined;
                sidebarWeb?: boolean | undefined;
            } | undefined;
            memories?: {
                enabled?: boolean | undefined;
                duration?: number | undefined;
                sidebarWeb?: boolean | undefined;
            } | undefined;
            people?: {
                enabled?: boolean | undefined;
                sidebarWeb?: boolean | undefined;
                minimumFaces?: number | undefined;
                updateStrategy?: import("../enum.js").PersonUpdateStrategy | undefined;
            } | undefined;
            ratings?: {
                enabled?: boolean | undefined;
            } | undefined;
            sharedLinks?: {
                enabled?: boolean | undefined;
                sidebarWeb?: boolean | undefined;
            } | undefined;
            tags?: {
                enabled?: boolean | undefined;
                sidebarWeb?: boolean | undefined;
            } | undefined;
            emailNotifications?: {
                enabled?: boolean | undefined;
                albumInvite?: boolean | undefined;
                albumUpdate?: boolean | undefined;
            } | undefined;
            download?: {
                archiveSize?: number | undefined;
                includeEmbeddedVideos?: boolean | undefined;
            } | undefined;
            purchase?: {
                showSupportBadge?: boolean | undefined;
                hideBuyButtonUntil?: string | undefined;
            } | undefined;
            cast?: {
                gCastEnabled?: boolean | undefined;
            } | undefined;
            recentlyAdded?: {
                sidebarWeb?: boolean | undefined;
            } | undefined;
        } | {
            licenseKey: string;
            activationKey: string;
            activatedAt: string;
        } | {
            isOnboarded: boolean;
        };
        userId: string;
    }>;
}
declare class AssetMetadataSync extends BaseSync {
    getDeletes(options: SyncQueryOptions, userId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        key: string;
        assetId: string;
        id: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions, userId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        key: string;
        value: Record<string, unknown>;
        assetId: string;
        updateId: string;
    }>;
}
declare class AssetOcrSync extends BaseSync {
    getDeletes(options: SyncQueryOptions, userId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        deletedAt: Date;
        assetId: string;
    }>;
    cleanupAuditTable(daysAgo: number): Promise<import("kysely").DeleteResult[]>;
    getUpserts(options: SyncQueryOptions, userId: string): AsyncIterableIterator<Partial<Omit<unknown, never>> & {
        id: string;
        assetId: string;
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        x3: number;
        y3: number;
        x4: number;
        y4: number;
        text: string;
        boxScore: number;
        textScore: number;
        updateId: string;
        isVisible: boolean;
    }>;
}
export {};

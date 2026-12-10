import { type Kysely, type ShallowDehydrateObject } from 'kysely';
import { MapAsset } from "../dtos/asset-response.dto.js";
import { SearchFilter, SearchOrder } from "../dtos/search.dto.js";
import { AssetStatus, AssetType, AssetVisibility } from "../enum.js";
import { DB } from "../schema/index.js";
import { type PaginationOptions } from "../utils/pagination.js";
export interface SearchAssetIdOptions {
    checksum?: Buffer;
    id?: string;
}
export interface SearchUserIdOptions {
    libraryId?: string | null;
    userIds?: string[];
}
export type SearchIdOptions = SearchAssetIdOptions & SearchUserIdOptions;
export interface SearchStatusOptions {
    isEncoded?: boolean;
    isFavorite?: boolean;
    isMotion?: boolean;
    isOffline?: boolean;
    isNotInAlbum?: boolean;
    type?: AssetType;
    status?: AssetStatus;
    withArchived?: boolean;
    withDeleted?: boolean;
    visibility?: AssetVisibility;
}
export interface SearchOneToOneRelationOptions {
    withExif?: boolean;
    withStacked?: boolean;
}
export interface SearchRelationOptions extends SearchOneToOneRelationOptions {
    withFaces?: boolean;
    withPeople?: boolean;
    viewingUserId?: string;
}
export interface SearchDateOptions {
    createdBefore?: Date;
    createdAfter?: Date;
    takenBefore?: Date;
    takenAfter?: Date;
    trashedBefore?: Date;
    trashedAfter?: Date;
    updatedBefore?: Date;
    updatedAfter?: Date;
}
export interface SearchPathOptions {
    encodedVideoPath?: string;
    originalFileName?: string;
    originalPath?: string;
    previewPath?: string;
    thumbnailPath?: string;
}
export interface SearchExifOptions {
    city?: string | null;
    country?: string | null;
    lensModel?: string | null;
    make?: string | null;
    model?: string | null;
    state?: string | null;
    description?: string | null;
    rating?: number | null;
}
export interface SearchEmbeddingOptions {
    embedding: string;
    userIds: string[];
}
export interface SearchOcrOptions {
    ocr?: string;
}
export interface SearchPeopleOptions {
    personIds?: string[];
}
export interface SearchTagOptions {
    tagIds?: string[] | null;
}
export interface SearchAlbumOptions {
    albumIds?: string[];
}
export interface SearchOrderOptions {
    orderDirection?: 'asc' | 'desc';
}
export interface SearchPaginationOptions {
    page: number;
    size: number;
}
type BaseAssetSearchOptions = SearchDateOptions & SearchIdOptions & SearchExifOptions & SearchOrderOptions & SearchPathOptions & SearchStatusOptions & SearchUserIdOptions & SearchPeopleOptions & SearchTagOptions & SearchAlbumOptions & SearchOcrOptions;
export type AssetSearchOptions = Omit<BaseAssetSearchOptions, 'visibility'> & SearchRelationOptions & {
    visibility?: AssetVisibility | 'not-locked';
};
export type AssetSearchBuilderOptions = Omit<AssetSearchOptions, 'orderDirection'>;
export interface AssetSearchScope {
    userIds: string[];
    lockedOwnerId: string;
    viewingUserId?: string;
}
export interface AssetSearchBuilderV3Options {
    filter?: SearchFilter;
    withExif?: boolean;
    withFaces?: boolean;
    withPeople?: boolean;
    withStacked?: boolean;
    order?: SearchOrder;
}
export type SmartSearchOptions = SearchDateOptions & SearchEmbeddingOptions & SearchExifOptions & SearchOneToOneRelationOptions & Omit<SearchStatusOptions, 'visibility'> & SearchUserIdOptions & SearchPeopleOptions & SearchTagOptions & SearchOcrOptions & {
    visibility?: AssetVisibility | 'not-locked';
    viewingUserId?: string;
};
export type LargeAssetSearchOptions = AssetSearchOptions & {
    minFileSize?: number;
};
export interface FaceEmbeddingSearch extends Omit<SearchEmbeddingOptions, 'userIds'> {
    clusterGroupId: string;
    hasPerson?: boolean;
    numResults: number;
    maxDistance: number;
    minBirthDate?: Date | null;
}
export interface FaceSearchResult {
    distance: number;
    id: string;
    personGroupId: string | null;
}
export interface AssetDuplicateResult {
    assetId: string;
    duplicateId: string | null;
    distance: number;
}
export interface GetStatesOptions {
    country?: string;
}
export interface GetCitiesOptions extends GetStatesOptions {
    state?: string;
}
export interface GetCameraModelsOptions {
    make?: string;
    lensModel?: string;
}
export interface GetCameraMakesOptions {
    model?: string;
    lensModel?: string;
}
export interface GetCameraLensModelsOptions {
    make?: string;
    model?: string;
}
export declare class SearchRepository {
    private db;
    constructor(db: Kysely<DB>);
    searchMetadata(pagination: SearchPaginationOptions, options: AssetSearchOptions): Promise<import("../utils/pagination.js").PaginationResult<{
        exifInfo?: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        } | undefined;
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[] | undefined;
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
    }>>;
    searchStatistics(options: AssetSearchOptions): Promise<{
        exifInfo?: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        } | undefined;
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[] | undefined;
        total: number;
    }>;
    searchRandom(size: number, options: AssetSearchOptions): Promise<{
        exifInfo?: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        } | undefined;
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[] | undefined;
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
    searchLargeAssets(size: number, options: LargeAssetSearchOptions): Promise<{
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
        }[] | undefined;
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
        exifInfo: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        };
    }[]>;
    searchSmart(pagination: SearchPaginationOptions, options: SmartSearchOptions): Promise<import("../utils/pagination.js").PaginationResult<{
        exifInfo?: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        } | undefined;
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[] | undefined;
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
    }>>;
    getEmbedding(assetId: string): Promise<{
        assetId: string;
        embedding: string;
    } | undefined>;
    searchFaces({ clusterGroupId, embedding, numResults, maxDistance, hasPerson, minBirthDate }: FaceEmbeddingSearch): Promise<{
        id: string;
        personGroupId: string | null;
        distance: number;
    }[]>;
    searchPlaces(placeName: string): Promise<{
        id: number;
        name: string;
        latitude: number;
        longitude: number;
        countryCode: string;
        admin1Code: string | null;
        admin2Code: string | null;
        modificationDate: Date;
        admin1Name: string | null;
        admin2Name: string | null;
        alternateNames: string | null;
    }[]>;
    getAssetsByCity(userIds: string[]): Promise<{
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
        }>;
    }[]>;
    upsert(assetId: string, embedding: string): Promise<void>;
    getCountries(userIds: string[]): Promise<string[]>;
    getStates(userIds: string[], { country }: GetStatesOptions): Promise<string[]>;
    getCities(userIds: string[], { country, state }: GetCitiesOptions): Promise<string[]>;
    getCameraMakes(userIds: string[], { model, lensModel }: GetCameraMakesOptions): Promise<string[]>;
    getCameraModels(userIds: string[], { make, lensModel }: GetCameraModelsOptions): Promise<string[]>;
    getCameraLensModels(userIds: string[], { make, model }: GetCameraLensModelsOptions): Promise<string[]>;
    searchMetadataV3(pagination: PaginationOptions, options: AssetSearchBuilderV3Options, scope: AssetSearchScope): Promise<import("../utils/pagination.js").PaginationResult<{
        exifInfo?: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        } | null | undefined;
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[] | undefined;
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
    }>>;
    searchRandomV3(size: number, options: Omit<AssetSearchBuilderV3Options, 'order'>, scope: AssetSearchScope): Promise<MapAsset[]>;
    searchSmartV3(pagination: PaginationOptions, options: Omit<AssetSearchBuilderV3Options, 'order'> & {
        embedding: string;
    }, scope: AssetSearchScope): Promise<import("../utils/pagination.js").PaginationResult<{
        exifInfo?: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        } | null | undefined;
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[] | undefined;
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
    }>>;
    searchStatisticsV3(options: AssetSearchBuilderV3Options, scope: AssetSearchScope): Promise<{
        exifInfo?: {
            assetId: string;
            description: string;
            rating: number | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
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
        } | null | undefined;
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
            person: ShallowDehydrateObject<import("../database.js").Person>;
        }[] | undefined;
        total: number;
    }>;
    private getExifField;
}
export {};

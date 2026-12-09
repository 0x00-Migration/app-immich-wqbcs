import { StorageAsset } from "../database.js";
import { AssetFileType, ImageFormat, PathType, PersonPathType, RawExtractedFormat, StorageFolder } from "../enum.js";
import { AssetRepository } from "../repositories/asset.repository.js";
import { ConfigRepository } from "../repositories/config.repository.js";
import { CryptoRepository } from "../repositories/crypto.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { MoveRepository } from "../repositories/move.repository.js";
import { PersonRepository } from "../repositories/person.repository.js";
import { StorageRepository } from "../repositories/storage.repository.js";
import { SystemMetadataRepository } from "../repositories/system-metadata.repository.js";
import type { VideoInterfaces } from "../types.js";
export interface MoveRequest {
    entityId: string;
    ownerId?: string;
    pathType: PathType;
    oldPath: string | null;
    newPath: string;
    assetInfo?: {
        sizeInBytes: number;
        checksum: Buffer;
    };
}
export type ThumbnailPathEntity = {
    id: string;
    ownerId: string;
};
export type PersonThumbnailPathEntity = {
    personGroupId: string;
    ownerId: string;
};
export type HlsSessionFolder = {
    ownerId: string;
    sessionId: string;
};
export type HlsVariantFolder = {
    ownerId: string;
    sessionId: string;
    variantIndex: number;
};
export type ImagePathOptions = {
    fileType: AssetFileType;
    format: ImageFormat | RawExtractedFormat;
    isEdited: boolean;
};
export declare class StorageCore {
    private assetRepository;
    private configRepository;
    private cryptoRepository;
    private moveRepository;
    private personRepository;
    private storageRepository;
    private systemMetadataRepository;
    private logger;
    private constructor();
    static create(assetRepository: AssetRepository, configRepository: ConfigRepository, cryptoRepository: CryptoRepository, moveRepository: MoveRepository, personRepository: PersonRepository, storageRepository: StorageRepository, systemMetadataRepository: SystemMetadataRepository, logger: LoggingRepository): StorageCore;
    static reset(): void;
    static getMediaLocation(): string;
    static setMediaLocation(location: string): void;
    static getFolderLocation(folder: StorageFolder, userId: string): string;
    static getLibraryFolder(user: {
        storageLabel: string | null;
        id: string;
    }): string;
    static getBaseFolder(folder: StorageFolder): string;
    static getPersonThumbnailPath(person: PersonThumbnailPathEntity): string;
    static getImagePath(asset: ThumbnailPathEntity, { fileType, format, isEdited }: ImagePathOptions): string;
    static getEncodedVideoPath(asset: ThumbnailPathEntity): string;
    static getHlsSessionFolder({ ownerId, sessionId }: HlsSessionFolder): string;
    static getHlsVariantFolder({ ownerId, sessionId, variantIndex }: HlsVariantFolder): string;
    static getAndroidMotionPath(asset: ThumbnailPathEntity, uuid: string): string;
    static isAndroidMotionPath(originalPath: string): boolean;
    static isImmichPath(path: string): boolean;
    moveAssetImage(asset: StorageAsset, fileType: AssetFileType, format: ImageFormat): Promise<void>;
    moveAssetVideo(asset: StorageAsset): Promise<void>;
    movePersonFile(person: PersonThumbnailPathEntity & {
        thumbnailPath: string;
    }, pathType: PersonPathType): Promise<void>;
    moveFile(request: MoveRequest): Promise<void>;
    private verifyNewPathContentsMatchesExpected;
    ensureFolders(input: string): void;
    removeEmptyDirs(folder: StorageFolder): Promise<void>;
    getVideoInterfaces(): Promise<VideoInterfaces>;
    private savePath;
    static getNestedFolder(folder: StorageFolder, ownerId: string, filename: string): string;
    static getNestedPath(folder: StorageFolder, ownerId: string, filename: string): string;
    private getDevices;
    private hasMaliOpenCL;
}

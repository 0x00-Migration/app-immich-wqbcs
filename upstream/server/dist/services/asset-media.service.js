var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import sanitize from 'sanitize-filename';
import { StorageCore } from "../cores/storage.core.js";
import { AssetMediaStatus, AssetRejectReason, AssetUploadAction, } from "../dtos/asset-media-response.dto.js";
import { AssetMediaSize, UploadFieldName, } from "../dtos/asset-media.dto.js";
import { isEditedOnly, isMetadataHidden } from "../dtos/auth.dto.js";
import { AssetFileType, AssetVisibility, CacheControl, ChecksumAlgorithm, JobName, Permission, StorageFolder, } from "../enum.js";
import { BaseService } from "./base.service.js";
import { requireUploadAccess } from "../utils/access.js";
import { asUploadRequest, onBeforeLink } from "../utils/asset.util.js";
import { isAssetChecksumConstraint } from "../utils/database.js";
import { ImmichFileResponse, getFileNameWithoutExtension, getFilenameExtension } from "../utils/file.js";
import { mimeTypes } from "../utils/mime-types.js";
import { fromChecksum } from "../utils/request.js";
let AssetMediaService = class AssetMediaService extends BaseService {
    async getUploadAssetIdByChecksum(auth, checksum) {
        if (!checksum) {
            return;
        }
        await this.requireAccess({ auth, permission: Permission.AssetUpload, ids: [auth.user.id] });
        const assetId = await this.assetRepository.getUploadAssetIdByChecksum(auth.user.id, fromChecksum(checksum));
        if (!assetId) {
            return;
        }
        return { id: assetId, status: AssetMediaStatus.DUPLICATE };
    }
    canUploadFile({ auth, fieldName, file, body }) {
        requireUploadAccess(auth);
        const filename = body.filename || file.originalName;
        switch (fieldName) {
            case UploadFieldName.ASSET_DATA: {
                if (mimeTypes.isAsset(filename)) {
                    return true;
                }
                break;
            }
            case UploadFieldName.SIDECAR_DATA: {
                if (mimeTypes.isSidecar(filename)) {
                    return true;
                }
                break;
            }
            case UploadFieldName.PROFILE_DATA: {
                if (mimeTypes.isProfile(filename)) {
                    return true;
                }
                break;
            }
        }
        this.logger.error(`Unsupported file type ${filename}`);
        throw new BadRequestException(`Unsupported file type ${filename}`);
    }
    getUploadFilename({ auth, fieldName, file, body }) {
        requireUploadAccess(auth);
        const extension = getFilenameExtension(body.filename || file.originalName);
        const lookup = {
            [UploadFieldName.ASSET_DATA]: extension,
            [UploadFieldName.SIDECAR_DATA]: '.xmp',
            [UploadFieldName.PROFILE_DATA]: extension,
        };
        return sanitize(`${file.uuid}${lookup[fieldName]}`);
    }
    getUploadFolder({ auth, fieldName, file }) {
        auth = requireUploadAccess(auth);
        let folder = StorageCore.getNestedFolder(StorageFolder.Upload, auth.user.id, file.uuid);
        if (fieldName === UploadFieldName.PROFILE_DATA) {
            folder = StorageCore.getFolderLocation(StorageFolder.Profile, auth.user.id);
        }
        this.storageRepository.mkdirSync(folder);
        return folder;
    }
    async onUploadError(request, file) {
        const uploadFilename = this.getUploadFilename(asUploadRequest(request, file));
        const uploadFolder = this.getUploadFolder(asUploadRequest(request, file));
        const uploadPath = `${uploadFolder}/${uploadFilename}`;
        await this.jobRepository.queue({ name: JobName.FileDelete, data: { files: [uploadPath] } });
    }
    async uploadAsset(auth, dto, file, sidecarFile) {
        let asset;
        try {
            await this.requireAccess({
                auth,
                permission: Permission.AssetUpload,
                ids: [auth.user.id],
            });
            this.requireQuota(auth, file.size);
            if (dto.livePhotoVideoId) {
                if (auth.sharedLink) {
                    const ids = new Set([dto.livePhotoVideoId]);
                    const [assetIds1, assetIds2] = await Promise.all([
                        this.accessRepository.asset.checkSharedLinkAccess(auth.sharedLink.id, ids),
                        this.accessRepository.asset.checkOwnerAccess(auth.user.id, ids, false),
                    ]);
                    if (!assetIds1.intersection(assetIds2).has(dto.livePhotoVideoId)) {
                        throw new BadRequestException(`Not found or no ${Permission.AssetUpdate} permission`);
                    }
                }
                else {
                    await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: [dto.livePhotoVideoId] });
                }
                await onBeforeLink({ asset: this.assetRepository, event: this.eventRepository }, { userId: auth.user.id, livePhotoVideoId: dto.livePhotoVideoId });
            }
            asset = await this.assetRepository.create({
                ownerId: auth.user.id,
                libraryId: null,
                checksum: file.checksum,
                checksumAlgorithm: ChecksumAlgorithm.sha1File,
                originalPath: file.originalPath,
                fileCreatedAt: dto.fileCreatedAt,
                fileModifiedAt: dto.fileModifiedAt,
                localDateTime: dto.fileCreatedAt,
                type: mimeTypes.assetType(file.originalPath),
                isFavorite: dto.isFavorite,
                duration: dto.duration || null,
                visibility: dto.visibility ?? AssetVisibility.Timeline,
                livePhotoVideoId: dto.livePhotoVideoId,
                originalFileName: dto.filename || file.originalName,
            });
            if (dto.metadata?.length) {
                await this.assetRepository.upsertMetadata(asset.id, dto.metadata);
            }
            if (sidecarFile) {
                await this.assetRepository.upsertFile({
                    assetId: asset.id,
                    path: sidecarFile.originalPath,
                    type: AssetFileType.Sidecar,
                });
                await this.storageRepository.utimes(sidecarFile.originalPath, new Date(), new Date(dto.fileModifiedAt));
            }
            await this.storageRepository.utimes(file.originalPath, new Date(), new Date(dto.fileModifiedAt));
            await this.assetRepository.upsertExif({
                exif: { assetId: asset.id, fileSizeInByte: file.size },
                lockedPropertiesBehavior: 'override',
            });
            await this.jobRepository.queue({ name: JobName.AssetExtractMetadata, data: { id: asset.id, source: 'upload' } });
            if (auth.sharedLink) {
                await this.addToSharedLink(auth.sharedLink, asset.id);
            }
            await this.eventRepository.emit('AssetCreate', { asset, file });
            return { id: asset.id, status: AssetMediaStatus.CREATED };
        }
        catch (error) {
            await this.jobRepository.queue({
                name: JobName.FileDelete,
                data: { files: [file.originalPath, sidecarFile?.originalPath] },
            });
            if (isAssetChecksumConstraint(error)) {
                const duplicateId = await this.assetRepository.getUploadAssetIdByChecksum(auth.user.id, file.checksum);
                if (!duplicateId) {
                    this.logger.error(`Error locating duplicate for checksum constraint`);
                    throw new InternalServerErrorException();
                }
                if (auth.sharedLink) {
                    await this.addToSharedLink(auth.sharedLink, duplicateId);
                }
                this.logger.debug(`Duplicate asset upload rejected: existing asset ${duplicateId}`);
                return { status: AssetMediaStatus.DUPLICATE, id: duplicateId };
            }
            if (asset) {
                await this.assetRepository.remove({ id: asset.id });
            }
            this.logger.error(`Error uploading file ${error}`, error?.stack);
            throw error;
        }
    }
    async downloadOriginal(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetDownload, ids: [id] });
        const { originalPath, originalFileName, editedPath } = await this.assetRepository.getForOriginal(id, isEditedOnly(auth, dto.edited));
        const path = editedPath ?? originalPath;
        return new ImmichFileResponse({
            path,
            fileName: getFileNameWithoutExtension(originalFileName) + getFilenameExtension(path),
            contentType: mimeTypes.lookup(path),
            cacheControl: CacheControl.PrivateWithCache,
        });
    }
    async viewThumbnail(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetView, ids: [id] });
        if (dto.size === AssetMediaSize.Original) {
            throw new BadRequestException('May not request original file');
        }
        const edited = isEditedOnly(auth, dto.edited);
        const size = (dto.size ?? AssetMediaSize.THUMBNAIL);
        const { originalPath, originalFileName, path } = await this.assetRepository.getForThumbnail(id, size, edited);
        if (size === AssetFileType.FullSize && mimeTypes.isWebSupportedImage(originalPath) && !edited) {
            return { targetSize: 'original' };
        }
        if (dto.size === AssetMediaSize.FULLSIZE && !path) {
            return { targetSize: AssetMediaSize.PREVIEW };
        }
        if (!path) {
            throw new NotFoundException('Asset media not found');
        }
        const fileNameBase = isMetadataHidden(auth) ? id : getFileNameWithoutExtension(originalFileName);
        const fileName = `${fileNameBase}_${size}${getFilenameExtension(path)}`;
        return new ImmichFileResponse({
            fileName,
            path,
            contentType: mimeTypes.lookup(path),
            cacheControl: CacheControl.PrivateWithCache,
        });
    }
    async playbackVideo(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetView, ids: [id] });
        const asset = await this.assetRepository.getForVideo(id);
        if (!asset) {
            throw new NotFoundException('Asset not found or asset is not a video');
        }
        const filepath = asset.encodedVideoPath || asset.originalPath;
        return new ImmichFileResponse({
            path: filepath,
            contentType: mimeTypes.lookup(filepath),
            cacheControl: CacheControl.PrivateWithCache,
        });
    }
    async bulkUploadCheck(auth, dto) {
        const checksums = dto.assets.map((asset) => fromChecksum(asset.checksum));
        const results = await this.assetRepository.getByChecksums(auth.user.id, checksums);
        const checksumMap = {};
        for (const { id, deletedAt, checksum } of results) {
            checksumMap[checksum.toString('hex')] = { id, isTrashed: !!deletedAt };
        }
        return {
            results: dto.assets.map(({ id, checksum }) => {
                const duplicate = checksumMap[fromChecksum(checksum).toString('hex')];
                if (duplicate) {
                    return {
                        id,
                        action: AssetUploadAction.REJECT,
                        reason: AssetRejectReason.DUPLICATE,
                        assetId: duplicate.id,
                        isTrashed: duplicate.isTrashed,
                    };
                }
                return {
                    id,
                    action: AssetUploadAction.ACCEPT,
                };
            }),
        };
    }
    async addToSharedLink(sharedLink, assetId) {
        if (!sharedLink.albumId) {
            await this.sharedLinkRepository.addAssets(sharedLink.id, [assetId]);
            return;
        }
        const album = await this.albumRepository.getById(sharedLink.albumId);
        if (!album) {
            return;
        }
        await this.albumRepository.addAssetIds(album.id, [assetId]);
        const userIds = album.albumUsers.map(({ user }) => user.id);
        await this.eventRepository.emit('AlbumUpdate', {
            id: album.id,
            userIds,
            recipientIds: userIds,
        });
    }
    requireQuota(auth, size) {
        if (auth.user.quotaSizeInBytes !== null && auth.user.quotaSizeInBytes < auth.user.quotaUsageInBytes + size) {
            throw new BadRequestException('Quota has been exceeded!');
        }
    }
};
AssetMediaService = __decorate([
    Injectable()
], AssetMediaService);
export { AssetMediaService };
//# sourceMappingURL=asset-media.service.js.map
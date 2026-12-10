var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import sanitize from 'sanitize-filename';
import { StorageCore } from "../cores/storage.core.js";
import { isEditedOnly } from "../dtos/auth.dto.js";
import { Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { HumanReadableSize } from "../utils/bytes.js";
import { getFileNameWithoutExtension, getFilenameExtension } from "../utils/file.js";
import { getPreferences } from "../utils/preferences.js";
let DownloadService = class DownloadService extends BaseService {
    async getDownloadInfo(auth, dto) {
        let assets;
        if (dto.assetIds) {
            const assetIds = dto.assetIds;
            await this.requireAccess({ auth, permission: Permission.AssetDownload, ids: assetIds });
            assets = this.downloadRepository.downloadAssetIds(assetIds);
        }
        else if (dto.albumId) {
            const albumId = dto.albumId;
            await this.requireAccess({ auth, permission: Permission.AlbumDownload, ids: [albumId] });
            assets = this.downloadRepository.downloadAlbumId(albumId);
        }
        else if (dto.userId) {
            const userId = dto.userId;
            await this.requireAccess({ auth, permission: Permission.TimelineDownload, ids: [userId] });
            assets = this.downloadRepository.downloadUserId(userId);
        }
        else {
            throw new BadRequestException('assetIds, albumId, or userId is required');
        }
        const targetSize = dto.archiveSize || HumanReadableSize.GiB * 4;
        const metadata = await this.userRepository.getMetadata(auth.user.id);
        const preferences = getPreferences(metadata);
        const motionIds = new Set();
        const archives = [];
        let archive = { size: 0, assetIds: [] };
        const addToArchive = ({ id, size }) => {
            archive.assetIds.push(id);
            archive.size += Number(size || 0);
            if (archive.size <= targetSize) {
                return;
            }
            archives.push(archive);
            archive = { size: 0, assetIds: [] };
        };
        for await (const asset of assets) {
            if (asset.livePhotoVideoId) {
                motionIds.add(asset.livePhotoVideoId);
            }
            addToArchive(asset);
        }
        if (motionIds.size > 0) {
            const motionAssets = this.downloadRepository.downloadMotionAssetIds([...motionIds]);
            for await (const motionAsset of motionAssets) {
                if (StorageCore.isAndroidMotionPath(motionAsset.originalPath) && !preferences.download.includeEmbeddedVideos) {
                    continue;
                }
                addToArchive(motionAsset);
            }
        }
        if (archive.assetIds.length > 0) {
            archives.push(archive);
        }
        let totalSize = 0;
        for (const archive of archives) {
            totalSize += archive.size;
        }
        return { totalSize, archives };
    }
    async downloadArchive(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetDownload, ids: dto.assetIds });
        const edited = isEditedOnly(auth, dto.edited);
        const zip = this.storageRepository.createZipStream();
        const assets = await this.assetRepository.getForOriginals(dto.assetIds, edited);
        const assetMap = new Map(assets.map((asset) => [asset.id, asset]));
        const paths = {};
        for (const assetId of dto.assetIds) {
            const asset = assetMap.get(assetId);
            if (!asset) {
                continue;
            }
            const { originalPath, editedPath, originalFileName } = asset;
            const name = getFileNameWithoutExtension(sanitize(originalFileName) || 'unnamed');
            const extension = getFilenameExtension(editedPath || originalPath);
            let filename = name + extension;
            const count = paths[filename] || 0;
            paths[filename] = count + 1;
            if (count !== 0) {
                filename = `${name}+${count}${extension}`;
            }
            let realpath = editedPath || originalPath;
            try {
                realpath = await this.storageRepository.realpath(realpath);
            }
            catch {
                this.logger.warn('Unable to resolve realpath', { realpath });
            }
            zip.addFile(realpath, filename);
        }
        void zip.finalize();
        return {
            stream: zip.stream,
            disposition: dto.archiveName && `attachment; filename*=UTF-8''${encodeURIComponent(dto.archiveName)}.zip`,
        };
    }
};
DownloadService = __decorate([
    Injectable()
], DownloadService);
export { DownloadService };
//# sourceMappingURL=download.service.js.map
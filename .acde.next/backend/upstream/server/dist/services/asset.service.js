var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { isUndefined, omitBy } from 'lodash-es';
import { DateTime, Duration } from 'luxon';
import { OnJob } from "../decorators.js";
import { mapAsset } from "../dtos/asset-response.dto.js";
import { AssetJobName, mapStats, } from "../dtos/asset.dto.js";
import { AssetEditAction, } from "../dtos/editing.dto.js";
import { AssetFileType, AssetStatus, AssetType, AssetVisibility, JobName, JobStatus, Permission, QueueName, } from "../enum.js";
import { BaseService } from "./base.service.js";
import { requireElevatedPermission } from "../utils/access.js";
import { getAssetFiles, getDimensions, isPanorama, onAfterUnlink, onBeforeLink, onBeforeUnlink, } from "../utils/asset.util.js";
import { updateLockedColumns } from "../utils/database.js";
import { extractTimeZone } from "../utils/date.js";
import { batched, findOrFail } from "../utils/misc.js";
import { transformOcrBoundingBox } from "../utils/transform.js";
let AssetService = class AssetService extends BaseService {
    async getStatistics(auth, dto) {
        if (dto.visibility === AssetVisibility.Locked) {
            requireElevatedPermission(auth);
        }
        const stats = await this.assetRepository.getStatistics(auth.user.id, dto);
        return mapStats(stats);
    }
    async get(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetRead, ids: [id] });
        const asset = await this.assetRepository.getById(id, {
            exifInfo: true,
            owner: true,
            faces: { person: true, viewingUserId: auth.user.id },
            stack: { assets: true },
            edits: true,
            tags: true,
        });
        if (!asset) {
            throw new BadRequestException('Asset not found');
        }
        return mapAsset(asset, { withStack: true, auth });
    }
    async update(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: [id] });
        const { description, dateTimeOriginal, latitude, longitude, rating, ...rest } = dto;
        const repos = { asset: this.assetRepository, event: this.eventRepository };
        let previousMotion = null;
        if (rest.livePhotoVideoId) {
            await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: [rest.livePhotoVideoId] });
            await onBeforeLink(repos, { userId: auth.user.id, livePhotoVideoId: rest.livePhotoVideoId });
        }
        else if (rest.livePhotoVideoId === null) {
            const asset = await this.findOrFail(id);
            if (asset.livePhotoVideoId) {
                previousMotion = await onBeforeUnlink(repos, { livePhotoVideoId: asset.livePhotoVideoId });
            }
        }
        const wroteMetadata = await this.updateExif({ id, description, dateTimeOriginal, latitude, longitude, rating });
        const asset = await this.assetRepository.update({ id, ...rest });
        if (previousMotion && asset) {
            await onAfterUnlink(repos, {
                userId: auth.user.id,
                livePhotoVideoId: previousMotion.id,
                visibility: asset.visibility,
            });
        }
        if (!asset) {
            throw new BadRequestException('Asset not found');
        }
        if (!wroteMetadata) {
            this.websocketRepository.clientSend('on_asset_update', auth.user.id, mapAsset(asset, { auth }));
        }
        return this.get(auth, id);
    }
    async updateAll(auth, dto) {
        const { ids, isFavorite, visibility, dateTimeOriginal, latitude, longitude, rating, description, duplicateId, dateTimeRelative, timeZone, } = dto;
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids });
        const assetDto = omitBy({ isFavorite, visibility, duplicateId }, isUndefined);
        const exifDto = omitBy({
            latitude,
            longitude,
            rating,
            description,
            dateTimeOriginal,
        }, isUndefined);
        let shouldWriteSidecar = false;
        if (Object.keys(exifDto).length > 0) {
            await this.assetRepository.updateAllExif(ids, exifDto);
            shouldWriteSidecar = true;
        }
        const extractedTimeZone = extractTimeZone(dateTimeOriginal);
        if ((dateTimeRelative !== undefined && dateTimeRelative !== 0) ||
            timeZone !== undefined ||
            extractedTimeZone?.type === 'fixed') {
            await this.assetRepository.updateDateTimeOriginal(ids, dateTimeRelative, timeZone ?? extractedTimeZone?.name);
            shouldWriteSidecar = true;
        }
        if (Object.keys(assetDto).length > 0) {
            await this.assetRepository.updateAll(ids, assetDto);
        }
        if (visibility === AssetVisibility.Locked) {
            await this.albumRepository.removeAssetsFromAll(ids);
        }
        if (shouldWriteSidecar) {
            await this.jobRepository.queueAll(ids.map((id) => ({ name: JobName.SidecarWrite, data: { id } })));
        }
        else {
            const assets = await this.assetRepository.getByIds(ids);
            for (const asset of assets) {
                this.websocketRepository.clientSend('on_asset_update', auth.user.id, mapAsset(asset, { auth }));
            }
        }
    }
    async copy(auth, { sourceId, targetId, albums = true, sidecar = true, sharedLinks = true, stack = true, favorite = true, }) {
        await this.requireAccess({ auth, permission: Permission.AssetCopy, ids: [sourceId, targetId] });
        const sourceAsset = await this.assetRepository.getForCopy(sourceId);
        const targetAsset = await this.assetRepository.getForCopy(targetId);
        if (!sourceAsset || !targetAsset) {
            throw new BadRequestException('Both assets must exist');
        }
        if (sourceId === targetId) {
            throw new BadRequestException('Source and target id must be distinct');
        }
        if (albums) {
            await this.albumRepository.copyAlbums({ sourceAssetId: sourceId, targetAssetId: targetId });
        }
        if (sharedLinks) {
            await this.sharedLinkAssetRepository.copySharedLinks({ sourceAssetId: sourceId, targetAssetId: targetId });
        }
        if (stack) {
            await this.copyStack({ sourceAsset, targetAsset });
        }
        if (favorite) {
            await this.assetRepository.update({ id: targetId, isFavorite: sourceAsset.isFavorite });
        }
        if (sidecar) {
            await this.copySidecar({ sourceAsset, targetAsset });
        }
    }
    async copyStack({ sourceAsset, targetAsset, }) {
        if (!sourceAsset.stackId) {
            return;
        }
        if (targetAsset.stackId) {
            await this.stackRepository.merge({ sourceId: sourceAsset.stackId, targetId: targetAsset.stackId });
            await this.stackRepository.delete(sourceAsset.stackId);
        }
        else {
            await this.assetRepository.update({ id: targetAsset.id, stackId: sourceAsset.stackId });
        }
    }
    async copySidecar({ sourceAsset, targetAsset, }) {
        const { sidecarFile: sourceFile } = getAssetFiles(sourceAsset.files);
        if (!sourceFile?.path) {
            return;
        }
        const { sidecarFile: targetFile } = getAssetFiles(targetAsset.files ?? []);
        if (targetFile?.path) {
            await this.storageRepository.unlink(targetFile.path);
        }
        await this.storageRepository.copyFile(sourceFile.path, `${targetAsset.originalPath}.xmp`);
        await this.assetRepository.upsertFile({
            assetId: targetAsset.id,
            path: `${targetAsset.originalPath}.xmp`,
            type: AssetFileType.Sidecar,
        });
        await this.jobRepository.queue({ name: JobName.AssetExtractMetadata, data: { id: targetAsset.id } });
    }
    async handleAssetDeletionCheck() {
        const config = await this.getConfig({ withCache: false });
        const trashedDays = config.trash.enabled ? config.trash.days : 0;
        const trashedBefore = DateTime.now()
            .minus(Duration.fromObject({ days: trashedDays }))
            .toJSDate();
        let count = 0;
        for await (const assets of batched(this.assetJobRepository.streamForDeletedJob(trashedBefore))) {
            await this.jobRepository.queueAll(assets.map(({ id }) => ({ name: JobName.AssetDelete, data: { id, deleteOnDisk: true } })));
            count += assets.length;
        }
        if (count > 0) {
            this.logger.log(`Automatically queued ${count} expired trash asset(s) for deletion`);
        }
        return JobStatus.Success;
    }
    async handleAssetDeletion(job) {
        const { id, deleteOnDisk: isDeleteOnDiskRequest } = job;
        const asset = await this.assetJobRepository.getForAssetDeletion(id);
        if (!asset) {
            return JobStatus.Failed;
        }
        const deleteOnDisk = isDeleteOnDiskRequest && !asset.isOffline;
        if (asset.stack) {
            const remainingStackAssetIds = asset.stack.assets.map((a) => a.id).filter((assetId) => assetId !== id);
            let remainingCount = remainingStackAssetIds.length;
            if (asset.stack.primaryAssetId !== id) {
                remainingCount++;
            }
            if (remainingCount < 2) {
                await this.stackRepository.delete(asset.stack.id);
            }
            else if (asset.stack.primaryAssetId === id) {
                await this.stackRepository.update(asset.stack.id, {
                    id: asset.stack.id,
                    primaryAssetId: remainingStackAssetIds[0],
                });
            }
        }
        await this.assetRepository.remove(asset);
        if (!asset.libraryId) {
            await this.userRepository.updateUsage(asset.ownerId, -(asset.exifInfo?.fileSizeInByte || 0));
        }
        await this.eventRepository.emit('AssetDelete', { assetId: id, userId: asset.ownerId });
        if (asset.livePhotoVideoId) {
            const count = await this.assetRepository.getLivePhotoCount(asset.livePhotoVideoId);
            if (count === 0) {
                await this.jobRepository.queue({
                    name: JobName.AssetDelete,
                    data: { id: asset.livePhotoVideoId, deleteOnDisk },
                });
            }
        }
        const assetFiles = getAssetFiles(asset.files ?? []);
        const files = [
            assetFiles.thumbnailFile?.path,
            assetFiles.previewFile?.path,
            assetFiles.fullsizeFile?.path,
            assetFiles.editedFullsizeFile?.path,
            assetFiles.editedPreviewFile?.path,
            assetFiles.editedThumbnailFile?.path,
            assetFiles.encodedVideoFile?.path,
        ];
        if (deleteOnDisk) {
            files.push(assetFiles.sidecarFile?.path, asset.originalPath);
        }
        await this.jobRepository.queue({ name: JobName.FileDelete, data: { files: files.filter(Boolean) } });
        return JobStatus.Success;
    }
    async deleteAll(auth, dto) {
        const { ids, force } = dto;
        await this.requireAccess({ auth, permission: Permission.AssetDelete, ids });
        await this.assetRepository.updateAll(ids, {
            deletedAt: new Date(),
            status: force ? AssetStatus.Deleted : AssetStatus.Trashed,
        });
        await this.eventRepository.emit(force ? 'AssetDeleteAll' : 'AssetTrashAll', {
            assetIds: ids,
            userId: auth.user.id,
        });
    }
    async getMetadata(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetRead, ids: [id] });
        return this.assetRepository.getMetadata(id);
    }
    async getOcr(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetRead, ids: [id] });
        const ocr = await this.ocrRepository.getByAssetId(id);
        const asset = await this.assetRepository.getForOcr(id);
        if (!asset) {
            throw new BadRequestException('Asset not found');
        }
        const dimensions = getDimensions({
            exifImageHeight: asset.exifImageHeight,
            exifImageWidth: asset.exifImageWidth,
            orientation: asset.orientation,
        });
        return ocr.map((item) => transformOcrBoundingBox(item, asset.edits, dimensions));
    }
    async upsertBulkMetadata(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: dto.items.map((item) => item.assetId) });
        const uniqueKeys = new Set();
        for (const item of dto.items) {
            const key = `(${item.assetId}, ${item.key})`;
            if (uniqueKeys.has(key)) {
                throw new BadRequestException(`Duplicate items are not allowed: "${key}"`);
            }
            uniqueKeys.add(key);
        }
        return this.assetRepository.upsertBulkMetadata(dto.items);
    }
    async upsertMetadata(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: [id] });
        const uniqueKeys = new Set();
        for (const { key } of dto.items) {
            if (uniqueKeys.has(key)) {
                throw new BadRequestException(`Duplicate items are not allowed: "${key}"`);
            }
            uniqueKeys.add(key);
        }
        return this.assetRepository.upsertMetadata(id, dto.items);
    }
    async getMetadataByKey(auth, id, key) {
        await this.requireAccess({ auth, permission: Permission.AssetRead, ids: [id] });
        const item = await this.assetRepository.getMetadataByKey(id, key);
        if (!item) {
            throw new BadRequestException(`Metadata with key "${key}" not found for asset with id "${id}"`);
        }
        return item;
    }
    async deleteMetadataByKey(auth, id, key) {
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: [id] });
        return this.assetRepository.deleteMetadataByKey(id, key);
    }
    async deleteBulkMetadata(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: dto.items.map((item) => item.assetId) });
        await this.assetRepository.deleteBulkMetadata(dto.items);
    }
    async run(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: dto.assetIds });
        const jobs = [];
        for (const id of dto.assetIds) {
            switch (dto.name) {
                case AssetJobName.REFRESH_FACES: {
                    jobs.push({ name: JobName.AssetDetectFaces, data: { id } });
                    break;
                }
                case AssetJobName.REFRESH_METADATA: {
                    jobs.push({ name: JobName.AssetExtractMetadata, data: { id } });
                    break;
                }
                case AssetJobName.REGENERATE_THUMBNAIL: {
                    jobs.push({ name: JobName.AssetGenerateThumbnails, data: { id } });
                    break;
                }
                case AssetJobName.TRANSCODE_VIDEO: {
                    jobs.push({ name: JobName.AssetEncodeVideo, data: { id } });
                    break;
                }
            }
        }
        await this.jobRepository.queueAll(jobs);
    }
    findOrFail(id) {
        return findOrFail(() => this.assetRepository.getById(id), 'Asset');
    }
    async updateExif(dto) {
        const { id, description, dateTimeOriginal, latitude, longitude, rating } = dto;
        const writes = omitBy({
            description,
            dateTimeOriginal,
            timeZone: extractTimeZone(dateTimeOriginal)?.name,
            latitude,
            longitude,
            rating,
        }, isUndefined);
        if (Object.keys(writes).length === 0) {
            return false;
        }
        await this.assetRepository.upsertExif({
            exif: updateLockedColumns({
                assetId: id,
                ...writes,
            }),
            lockedPropertiesBehavior: 'append',
        });
        await this.jobRepository.queue({ name: JobName.SidecarWrite, data: { id } });
        return true;
    }
    async getAssetEdits(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetRead, ids: [id] });
        const edits = await this.assetEditRepository.getAll(id);
        return {
            assetId: id,
            edits,
        };
    }
    async editAsset(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetEditCreate, ids: [id] });
        const asset = await this.assetRepository.getForEdit(id);
        if (!asset) {
            throw new BadRequestException('Asset not found');
        }
        if (asset.type !== AssetType.Image) {
            throw new BadRequestException('Only images can be edited');
        }
        if (asset.livePhotoVideoId) {
            throw new BadRequestException('Editing live photos is not supported');
        }
        if (isPanorama(asset)) {
            throw new BadRequestException('Editing panorama images is not supported');
        }
        if (asset.originalPath?.toLowerCase().endsWith('.gif')) {
            throw new BadRequestException('Editing GIF images is not supported');
        }
        if (asset.originalPath?.toLowerCase().endsWith('.svg')) {
            throw new BadRequestException('Editing SVG images is not supported');
        }
        const { width: assetWidth, height: assetHeight } = getDimensions(asset);
        if (!assetWidth || !assetHeight) {
            throw new BadRequestException('Asset dimensions are not available for editing');
        }
        const edits = dto.edits;
        const crop = edits.find((e) => e.action === AssetEditAction.Crop);
        if (crop) {
            if (edits[0].action !== AssetEditAction.Crop) {
                throw new BadRequestException('Crop action must be the first edit action');
            }
            const { width: assetWidth, height: assetHeight } = getDimensions(asset);
            if (!assetWidth || !assetHeight) {
                throw new BadRequestException('Asset dimensions are not available for editing');
            }
            const { x, y, width, height } = crop.parameters;
            if (x + width > assetWidth || y + height > assetHeight) {
                throw new BadRequestException('Crop parameters are out of bounds');
            }
        }
        const newEdits = await this.assetEditRepository.replaceAll(id, edits);
        await this.jobRepository.queue({ name: JobName.AssetEditThumbnailGeneration, data: { id } });
        return {
            assetId: id,
            edits: newEdits,
        };
    }
    async removeAssetEdits(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetEditDelete, ids: [id] });
        const asset = await this.assetRepository.getById(id);
        if (!asset) {
            throw new BadRequestException('Asset not found');
        }
        await this.assetEditRepository.replaceAll(id, []);
        await this.jobRepository.queue({ name: JobName.AssetEditThumbnailGeneration, data: { id } });
    }
};
__decorate([
    OnJob({ name: JobName.AssetDeleteCheck, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AssetService.prototype, "handleAssetDeletionCheck", null);
__decorate([
    OnJob({ name: JobName.AssetDelete, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AssetService.prototype, "handleAssetDeletion", null);
AssetService = __decorate([
    Injectable()
], AssetService);
export { AssetService };
//# sourceMappingURL=asset.service.js.map
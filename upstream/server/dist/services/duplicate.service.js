var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { OnJob } from "../decorators.js";
import { BulkIdErrorReason } from "../dtos/asset-ids.response.dto.js";
import { mapAsset } from "../dtos/asset-response.dto.js";
import { AssetStatus, AssetVisibility, DatabaseLock, JobName, JobStatus, Permission, QueueName } from "../enum.js";
import { BaseService } from "./base.service.js";
import { suggestDuplicateKeepAssetIds } from "../utils/duplicate.js";
import { batched, isDuplicateDetectionEnabled } from "../utils/misc.js";
const uniqueNonEmptyLines = (values) => {
    const unique = new Set();
    const lines = [];
    for (const value of values) {
        if (!value) {
            continue;
        }
        for (const line of value.split(/\r?\n/)) {
            const trimmed = line.trim();
            if (!trimmed || unique.has(trimmed)) {
                continue;
            }
            unique.add(trimmed);
            lines.push(trimmed);
        }
    }
    return lines;
};
const getUniqueCoordinate = (assets, key) => {
    const values = assets
        .map((asset) => asset.exifInfo?.[key])
        .filter((value) => Number.isFinite(value));
    if (values.length === 0) {
        return null;
    }
    const unique = new Set(values);
    return unique.size === 1 ? [...unique][0] : null;
};
let DuplicateService = class DuplicateService extends BaseService {
    async getDuplicates(auth) {
        await this.duplicateRepository.cleanupSingletonGroups(auth.user.id);
        const duplicates = await this.duplicateRepository.getAll(auth.user.id);
        return duplicates.map(({ duplicateId, assets }) => {
            const mappedAssets = assets.map((asset) => mapAsset(asset, { auth }));
            return {
                duplicateId,
                assets: mappedAssets,
                suggestedKeepAssetIds: suggestDuplicateKeepAssetIds(mappedAssets),
            };
        });
    }
    async delete(auth, id) {
        await this.requireAccess({ auth, permission: Permission.DuplicateDelete, ids: [id] });
        await this.duplicateRepository.delete(auth.user.id, id);
    }
    async deleteAll(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.DuplicateDelete, ids: dto.ids });
        await this.duplicateRepository.deleteAll(auth.user.id, dto.ids);
    }
    async resolve(auth, dto) {
        const duplicateIds = dto.groups.map(({ duplicateId }) => duplicateId);
        await this.requireAccess({ auth, permission: Permission.DuplicateDelete, ids: duplicateIds });
        const results = [];
        for (const group of dto.groups) {
            try {
                results.push(await this.resolveGroup(auth, group));
            }
            catch (error) {
                this.logger.error(`Error resolving duplicate group ${group.duplicateId}: ${error}`, error?.stack);
                results.push({ id: group.duplicateId, success: false, error: BulkIdErrorReason.UNKNOWN });
            }
        }
        return results;
    }
    async resolveGroup(auth, group) {
        const { duplicateId, keepAssetIds, trashAssetIds } = group;
        const duplicateGroup = await this.duplicateRepository.get(auth.user.id, duplicateId);
        if (!duplicateGroup) {
            return { id: duplicateId, success: false, error: BulkIdErrorReason.NOT_FOUND };
        }
        const groupAssetIds = new Set(duplicateGroup.assets.map((a) => a.id));
        const idsToKeep = keepAssetIds.filter((id) => groupAssetIds.has(id));
        const idsToTrash = trashAssetIds.filter((id) => groupAssetIds.has(id));
        for (const assetId of groupAssetIds) {
            if (idsToKeep.includes(assetId) && idsToTrash.includes(assetId)) {
                return {
                    id: duplicateId,
                    success: false,
                    error: BulkIdErrorReason.VALIDATION,
                    errorMessage: 'An asset cannot be in both keepAssetIds and trashAssetIds',
                };
            }
            if (!idsToKeep.includes(assetId) && !idsToTrash.includes(assetId)) {
                return {
                    id: duplicateId,
                    success: false,
                    error: BulkIdErrorReason.VALIDATION,
                    errorMessage: 'Every asset must be in either keepAssetIds or trashAssetIds',
                };
            }
        }
        if (idsToTrash.length > 0) {
            const ids = await this.checkAccess({ auth, permission: Permission.AssetDelete, ids: idsToTrash });
            if (ids.size !== idsToTrash.length) {
                return {
                    id: duplicateId,
                    success: false,
                    error: BulkIdErrorReason.NO_PERMISSION,
                    errorMessage: 'No permission to delete assets',
                };
            }
        }
        if (idsToKeep.length === 1 && idsToTrash.length > 0) {
            const assetAlbumMap = await this.albumRepository.getByAssetIds(auth.user.id, [...groupAssetIds]);
            const { assetUpdate, exifUpdate, mergedAlbumIds, mergedTagIds, mergedTagValues } = this.getSyncMergeResult(duplicateGroup.assets, assetAlbumMap);
            if (mergedAlbumIds.length > 0) {
                const allowedAlbumIds = await this.checkAccess({
                    auth,
                    permission: Permission.AlbumAssetCreate,
                    ids: mergedAlbumIds,
                });
                const allowedShareIds = await this.checkAccess({
                    auth,
                    permission: Permission.AssetShare,
                    ids: idsToKeep,
                });
                if (allowedAlbumIds.size > 0 && allowedShareIds.size > 0) {
                    await this.albumRepository.addAssetIdsToAlbums([...allowedAlbumIds].flatMap((albumId) => [...allowedShareIds].map((assetId) => ({ albumId, assetId }))));
                }
            }
            if (mergedTagIds.length > 0) {
                const allowedTagIds = await this.checkAccess({
                    auth,
                    permission: Permission.TagAsset,
                    ids: mergedTagIds,
                });
                if (allowedTagIds.size > 0) {
                    await Promise.all(idsToKeep.map((assetId) => this.tagRepository.replaceAssetTags(assetId, [...allowedTagIds])));
                    await this.assetRepository.updateAllExif(idsToKeep, { tags: mergedTagValues });
                }
            }
            const hasExifUpdate = Object.keys(exifUpdate).length > 0;
            const hasTagUpdate = mergedTagIds.length > 0;
            if (hasExifUpdate) {
                await this.assetRepository.updateAllExif(idsToKeep, exifUpdate);
            }
            if (hasExifUpdate || hasTagUpdate) {
                await this.jobRepository.queueAll(idsToKeep.map((id) => ({ name: JobName.SidecarWrite, data: { id } })));
            }
            await this.assetRepository.updateAll(idsToKeep, { duplicateId: null, ...assetUpdate });
        }
        else if (idsToKeep.length > 0) {
            await this.assetRepository.updateAll(idsToKeep, { duplicateId: null });
        }
        if (idsToTrash.length > 0) {
            const { trash } = await this.getConfig({ withCache: true });
            const isForce = !trash.enabled;
            await this.assetRepository.updateAll(idsToTrash, {
                deletedAt: new Date(),
                status: isForce ? AssetStatus.Deleted : AssetStatus.Trashed,
                duplicateId: null,
            });
            await this.eventRepository.emit(isForce ? 'AssetDeleteAll' : 'AssetTrashAll', {
                assetIds: idsToTrash,
                userId: auth.user.id,
            });
        }
        return { id: duplicateId, success: true };
    }
    getSyncMergeResult(assets, assetAlbumMap = new Map()) {
        const response = {
            mergedAlbumIds: [],
            mergedTagIds: [],
            mergedTagValues: [],
            assetUpdate: {},
            exifUpdate: {},
        };
        response.assetUpdate.isFavorite = assets.some((asset) => asset.isFavorite);
        const visibilityOrder = [AssetVisibility.Locked, AssetVisibility.Archive, AssetVisibility.Timeline];
        let visibility = visibilityOrder.find((level) => assets.some((asset) => asset.visibility === level));
        if (!visibility && assets.some((asset) => asset.visibility === AssetVisibility.Hidden)) {
            visibility = AssetVisibility.Hidden;
        }
        if (visibility) {
            response.assetUpdate.visibility = visibility;
        }
        let rating = 0;
        for (const asset of assets) {
            const assetRating = asset.exifInfo?.rating ?? 0;
            if (assetRating > rating) {
                rating = assetRating;
            }
        }
        if (rating > 0) {
            response.exifUpdate.rating = rating;
        }
        const descriptionLines = uniqueNonEmptyLines(assets.map((asset) => asset.exifInfo?.description));
        const description = descriptionLines.length > 0 ? descriptionLines.join('\n') : null;
        if (description !== null) {
            response.exifUpdate.description = description;
        }
        const latitude = getUniqueCoordinate(assets, 'latitude');
        const longitude = getUniqueCoordinate(assets, 'longitude');
        if (latitude !== null && longitude !== null) {
            response.exifUpdate.latitude = latitude;
            response.exifUpdate.longitude = longitude;
        }
        const albumIdSet = new Set();
        for (const [, albumIds] of assetAlbumMap) {
            for (const albumId of albumIds) {
                albumIdSet.add(albumId);
            }
        }
        response.mergedAlbumIds = [...albumIdSet];
        const allTags = assets.flatMap((asset) => asset.tags ?? []);
        const tagIds = [...new Set(allTags.map((tag) => tag.id).filter((id) => !!id))];
        const tagValues = [...new Set(allTags.map((tag) => tag.value).filter((v) => !!v))];
        if (tagIds.length > 0) {
            response.mergedTagIds = tagIds;
            response.mergedTagValues = tagValues;
        }
        return response;
    }
    async handleQueueSearchDuplicates({ force }) {
        const { machineLearning } = await this.getConfig({ withCache: false });
        if (!isDuplicateDetectionEnabled(machineLearning)) {
            return JobStatus.Skipped;
        }
        for await (const assets of batched(this.assetJobRepository.streamForSearchDuplicates(force))) {
            await this.jobRepository.queueAll(assets.map((asset) => ({ name: JobName.AssetDetectDuplicates, data: { id: asset.id } })));
        }
        return JobStatus.Success;
    }
    async handleSearchDuplicates({ id }) {
        return this.databaseRepository.withLock(DatabaseLock.DuplicateDetection, async () => {
            const { machineLearning } = await this.getConfig({ withCache: true });
            if (!isDuplicateDetectionEnabled(machineLearning)) {
                return JobStatus.Skipped;
            }
            const asset = await this.assetJobRepository.getForSearchDuplicatesJob(id);
            if (!asset) {
                this.logger.error(`Asset ${id} not found`);
                return JobStatus.Failed;
            }
            if (asset.stackId) {
                this.logger.debug(`Asset ${id} is part of a stack, skipping`);
                return JobStatus.Skipped;
            }
            if (asset.visibility === AssetVisibility.Hidden) {
                this.logger.debug(`Asset ${id} is not visible, skipping`);
                return JobStatus.Skipped;
            }
            if (asset.visibility === AssetVisibility.Locked) {
                this.logger.debug(`Asset ${id} is locked, skipping`);
                return JobStatus.Skipped;
            }
            if (!asset.embedding) {
                this.logger.debug(`Asset ${id} is missing embedding`);
                return JobStatus.Failed;
            }
            const duplicateAssets = await this.duplicateRepository.search({
                assetId: asset.id,
                embedding: asset.embedding,
                maxDistance: machineLearning.duplicateDetection.maxDistance,
                type: asset.type,
                userIds: [asset.ownerId],
            });
            let assetIds = [asset.id];
            if (duplicateAssets.length > 0) {
                this.logger.debug(`Found ${duplicateAssets.length} duplicate${duplicateAssets.length === 1 ? '' : 's'} for asset ${asset.id}`);
                assetIds = await this.updateDuplicates(asset, duplicateAssets);
            }
            else if (asset.duplicateId) {
                this.logger.debug(`No duplicates found for asset ${asset.id}, removing duplicateId`);
                await this.assetRepository.update({ id: asset.id, duplicateId: null });
            }
            const duplicatesDetectedAt = new Date();
            await this.assetRepository.upsertJobStatus(...assetIds.map((assetId) => ({ assetId, duplicatesDetectedAt })));
            return JobStatus.Success;
        });
    }
    async updateDuplicates(asset, duplicateAssets) {
        const duplicateIds = [
            ...new Set(duplicateAssets
                .filter((asset) => !!asset.duplicateId)
                .map((duplicate) => duplicate.duplicateId)),
        ];
        const targetDuplicateId = asset.duplicateId ?? duplicateIds.shift() ?? this.cryptoRepository.randomUUID();
        const assetIdsToUpdate = duplicateAssets
            .filter((asset) => asset.duplicateId !== targetDuplicateId)
            .map((duplicate) => duplicate.assetId);
        assetIdsToUpdate.push(asset.id);
        await this.duplicateRepository.merge({
            targetId: targetDuplicateId,
            assetIds: assetIdsToUpdate,
            sourceIds: duplicateIds,
        });
        return assetIdsToUpdate;
    }
};
__decorate([
    OnJob({ name: JobName.AssetDetectDuplicatesQueueAll, queue: QueueName.DuplicateDetection }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DuplicateService.prototype, "handleQueueSearchDuplicates", null);
__decorate([
    OnJob({ name: JobName.AssetDetectDuplicates, queue: QueueName.DuplicateDetection }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DuplicateService.prototype, "handleSearchDuplicates", null);
DuplicateService = __decorate([
    Injectable()
], DuplicateService);
export { DuplicateService };
//# sourceMappingURL=duplicate.service.js.map
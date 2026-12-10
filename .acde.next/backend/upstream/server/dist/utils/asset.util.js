import { BadRequestException } from '@nestjs/common';
import { StorageCore } from "../cores/storage.core.js";
import { BulkIdErrorReason } from "../dtos/asset-ids.response.dto.js";
import { AssetFileType, AssetType, AssetVisibility, Permission } from "../enum.js";
import { checkAccess } from "./access.js";
export const getAssetFile = (files, type, { isEdited }) => {
    return files.find((file) => file.type === type && file.isEdited === isEdited);
};
export const getAssetFiles = (files) => ({
    fullsizeFile: getAssetFile(files, AssetFileType.FullSize, { isEdited: false }),
    previewFile: getAssetFile(files, AssetFileType.Preview, { isEdited: false }),
    thumbnailFile: getAssetFile(files, AssetFileType.Thumbnail, { isEdited: false }),
    sidecarFile: getAssetFile(files, AssetFileType.Sidecar, { isEdited: false }),
    editedFullsizeFile: getAssetFile(files, AssetFileType.FullSize, { isEdited: true }),
    editedPreviewFile: getAssetFile(files, AssetFileType.Preview, { isEdited: true }),
    editedThumbnailFile: getAssetFile(files, AssetFileType.Thumbnail, { isEdited: true }),
    encodedVideoFile: getAssetFile(files, AssetFileType.EncodedVideo, { isEdited: false }),
});
export const addAssets = async (auth, repositories, dto) => {
    const { access, bulk } = repositories;
    const existingAssetIds = await bulk.getAssetIds(dto.parentId, dto.assetIds);
    const notPresentAssetIds = dto.assetIds.filter((id) => !existingAssetIds.has(id));
    const allowedAssetIds = await checkAccess(access, {
        auth,
        permission: dto.permission,
        ids: notPresentAssetIds,
    });
    const results = [];
    for (const assetId of dto.assetIds) {
        const hasAsset = existingAssetIds.has(assetId);
        if (hasAsset) {
            results.push({ id: assetId, success: false, error: BulkIdErrorReason.DUPLICATE });
            continue;
        }
        const hasAccess = allowedAssetIds.has(assetId);
        if (!hasAccess) {
            results.push({ id: assetId, success: false, error: BulkIdErrorReason.NO_PERMISSION });
            continue;
        }
        existingAssetIds.add(assetId);
        results.push({ id: assetId, success: true });
    }
    const newAssetIds = results.filter(({ success }) => success).map(({ id }) => id);
    if (newAssetIds.length > 0) {
        await bulk.addAssetIds(dto.parentId, newAssetIds);
    }
    return results;
};
export const removeAssets = async (auth, repositories, dto) => {
    const { access, bulk } = repositories;
    const canAlwaysRemove = await checkAccess(access, { auth, permission: dto.canAlwaysRemove, ids: [dto.parentId] });
    const existingAssetIds = await bulk.getAssetIds(dto.parentId, dto.assetIds);
    const allowedAssetIds = canAlwaysRemove.has(dto.parentId)
        ? existingAssetIds
        : await checkAccess(access, { auth, permission: Permission.AssetShare, ids: existingAssetIds });
    const results = [];
    for (const assetId of dto.assetIds) {
        const hasAsset = existingAssetIds.has(assetId);
        if (!hasAsset) {
            results.push({ id: assetId, success: false, error: BulkIdErrorReason.NOT_FOUND });
            continue;
        }
        const hasAccess = allowedAssetIds.has(assetId);
        if (!hasAccess) {
            results.push({ id: assetId, success: false, error: BulkIdErrorReason.NO_PERMISSION });
            continue;
        }
        existingAssetIds.delete(assetId);
        results.push({ id: assetId, success: true });
    }
    const removedIds = results.filter(({ success }) => success).map(({ id }) => id);
    if (removedIds.length > 0) {
        await bulk.removeAssetIds(dto.parentId, removedIds);
    }
    return results;
};
export const getMyPartnerIds = async ({ userId, repository, timelineEnabled }) => {
    const partnerIds = new Set();
    const partners = await repository.getAll(userId);
    for (const partner of partners) {
        if (!partner.sharedBy || !partner.sharedWith) {
            continue;
        }
        if (partner.sharedWithId !== userId) {
            continue;
        }
        if (timelineEnabled && !partner.inTimeline) {
            continue;
        }
        partnerIds.add(partner.sharedById);
    }
    return [...partnerIds];
};
export const onBeforeLink = async ({ asset: assetRepository, event: eventRepository }, { userId, livePhotoVideoId }) => {
    const motionAsset = await assetRepository.getById(livePhotoVideoId);
    if (!motionAsset) {
        throw new BadRequestException('Live photo video not found');
    }
    if (motionAsset.type !== AssetType.Video) {
        throw new BadRequestException('Live photo video must be a video');
    }
    if (motionAsset.visibility !== AssetVisibility.Timeline) {
        return;
    }
    await assetRepository.update({ id: livePhotoVideoId, visibility: AssetVisibility.Hidden });
    await eventRepository.emit('AssetHide', { assetId: motionAsset.id, userId });
};
export const onBeforeUnlink = async ({ asset: assetRepository }, { livePhotoVideoId }) => {
    const motion = await assetRepository.getById(livePhotoVideoId);
    if (!motion) {
        return null;
    }
    if (StorageCore.isAndroidMotionPath(motion.originalPath)) {
        throw new BadRequestException('Cannot unlink Android motion photos');
    }
    return motion;
};
export const onAfterUnlink = async ({ asset: assetRepository, event: eventRepository }, { userId, livePhotoVideoId, visibility }) => {
    await assetRepository.update({ id: livePhotoVideoId, visibility });
    await eventRepository.emit('AssetShow', { assetId: livePhotoVideoId, userId });
};
export function mapToUploadFile(file) {
    return {
        uuid: file.uuid,
        checksum: file.checksum,
        originalPath: file.path,
        originalName: Buffer.from(file.originalname, 'latin1').toString('utf8'),
        size: file.size,
    };
}
export const asUploadRequest = (request, file) => {
    return {
        auth: request.user || null,
        body: request.body,
        fieldName: file.fieldname,
        file: mapToUploadFile(file),
    };
};
const isFlipped = (orientation) => {
    const value = Number(orientation);
    return value && [5, 6, 7, 8, -90, 90].includes(value);
};
export const getDimensions = ({ exifImageHeight: height, exifImageWidth: width, orientation, }) => {
    if (!width || !height) {
        return { width: 0, height: 0 };
    }
    if (isFlipped(orientation)) {
        return { width: height, height: width };
    }
    return { width, height };
};
export const isPanorama = (asset) => {
    return asset.projectionType === 'EQUIRECTANGULAR' || asset.originalFileName.toLowerCase().endsWith('.insp');
};
//# sourceMappingURL=asset.util.js.map
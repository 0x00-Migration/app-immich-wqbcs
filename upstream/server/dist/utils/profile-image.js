import { join } from 'node:path';
import { THUMBNAIL_DECODING_TIER } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { StorageFolder } from "../enum.js";
export const generateProfileImage = async ({ media, crypto, storageCore }, { image }, userId, input) => {
    const outputPath = join(StorageCore.getFolderLocation(StorageFolder.Profile, userId), `${crypto.randomUUID()}.${image.thumbnail.format}`);
    storageCore.ensureFolders(outputPath);
    const decoded = await media.decodeImage(input, { colorspace: image.colorspace, processInvalidImages: false });
    await media.generateThumbnail(decoded, {
        colorspace: image.colorspace,
        format: image.thumbnail.format,
        quality: image.thumbnail.quality,
        progressive: image.thumbnail.progressive,
        size: image.thumbnail.size,
        processInvalidImages: false,
        decodingTier: THUMBNAIL_DECODING_TIER,
    }, outputPath);
    return outputPath;
};
//# sourceMappingURL=profile-image.js.map
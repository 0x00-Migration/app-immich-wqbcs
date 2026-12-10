import { dirname, join, resolve } from 'node:path';
import { AssetFileType, AssetPathType, PersonPathType, StorageFolder, UserPathType, } from "../enum.js";
import { getAssetFile } from "../utils/asset.util.js";
import { getConfig } from "../utils/config.js";
let instance;
let mediaLocation;
export class StorageCore {
    assetRepository;
    configRepository;
    cryptoRepository;
    moveRepository;
    personRepository;
    storageRepository;
    systemMetadataRepository;
    logger;
    constructor(assetRepository, configRepository, cryptoRepository, moveRepository, personRepository, storageRepository, systemMetadataRepository, logger) {
        this.assetRepository = assetRepository;
        this.configRepository = configRepository;
        this.cryptoRepository = cryptoRepository;
        this.moveRepository = moveRepository;
        this.personRepository = personRepository;
        this.storageRepository = storageRepository;
        this.systemMetadataRepository = systemMetadataRepository;
        this.logger = logger;
        this.logger.setContext(StorageCore.name);
    }
    static create(assetRepository, configRepository, cryptoRepository, moveRepository, personRepository, storageRepository, systemMetadataRepository, logger) {
        if (!instance) {
            instance = new StorageCore(assetRepository, configRepository, cryptoRepository, moveRepository, personRepository, storageRepository, systemMetadataRepository, logger);
        }
        return instance;
    }
    static reset() {
        instance = null;
    }
    static getMediaLocation() {
        if (mediaLocation === undefined) {
            throw new Error('Media location is not set.');
        }
        return mediaLocation;
    }
    static setMediaLocation(location) {
        mediaLocation = location;
    }
    static getFolderLocation(folder, userId) {
        return join(StorageCore.getBaseFolder(folder), userId);
    }
    static getLibraryFolder(user) {
        return join(StorageCore.getBaseFolder(StorageFolder.Library), user.storageLabel || user.id);
    }
    static getBaseFolder(folder) {
        return join(StorageCore.getMediaLocation(), folder);
    }
    static getPersonThumbnailPath(person) {
        return StorageCore.getNestedPath(StorageFolder.Thumbnails, person.ownerId, `${person.personGroupId}.jpeg`);
    }
    static getImagePath(asset, { fileType, format, isEdited }) {
        return StorageCore.getNestedPath(StorageFolder.Thumbnails, asset.ownerId, `${asset.id}_${fileType}${isEdited ? '_edited' : ''}.${format}`);
    }
    static getEncodedVideoPath(asset) {
        return StorageCore.getNestedPath(StorageFolder.EncodedVideo, asset.ownerId, `${asset.id}.mp4`);
    }
    static getHlsSessionFolder({ ownerId, sessionId }) {
        return StorageCore.getNestedPath(StorageFolder.EncodedVideo, ownerId, sessionId);
    }
    static getHlsVariantFolder({ ownerId, sessionId, variantIndex }) {
        return join(StorageCore.getHlsSessionFolder({ ownerId, sessionId }), variantIndex.toString());
    }
    static getAndroidMotionPath(asset, uuid) {
        return StorageCore.getNestedPath(StorageFolder.EncodedVideo, asset.ownerId, `${uuid}-MP.mp4`);
    }
    static isAndroidMotionPath(originalPath) {
        return originalPath.startsWith(StorageCore.getBaseFolder(StorageFolder.EncodedVideo));
    }
    static isImmichPath(path) {
        const resolvedPath = resolve(path);
        const resolvedAppMediaLocation = StorageCore.getMediaLocation();
        const normalizedPath = resolvedPath.endsWith('/') ? resolvedPath : resolvedPath + '/';
        const normalizedAppMediaLocation = resolvedAppMediaLocation.endsWith('/')
            ? resolvedAppMediaLocation
            : resolvedAppMediaLocation + '/';
        return normalizedPath.startsWith(normalizedAppMediaLocation);
    }
    async moveAssetImage(asset, fileType, format) {
        const { id: entityId, files } = asset;
        const oldFile = getAssetFile(files, fileType, { isEdited: false });
        return this.moveFile({
            entityId,
            pathType: fileType,
            oldPath: oldFile?.path || null,
            newPath: StorageCore.getImagePath(asset, { fileType, format, isEdited: false }),
        });
    }
    async moveAssetVideo(asset) {
        const encodedVideoFile = getAssetFile(asset.files, AssetFileType.EncodedVideo, { isEdited: false });
        return this.moveFile({
            entityId: asset.id,
            pathType: AssetPathType.EncodedVideo,
            oldPath: encodedVideoFile?.path || null,
            newPath: StorageCore.getEncodedVideoPath(asset),
        });
    }
    async movePersonFile(person, pathType) {
        const { ownerId, personGroupId, thumbnailPath } = person;
        switch (pathType) {
            case PersonPathType.Face: {
                await this.moveFile({
                    entityId: personGroupId,
                    ownerId,
                    pathType,
                    oldPath: thumbnailPath,
                    newPath: StorageCore.getPersonThumbnailPath(person),
                });
            }
        }
    }
    async moveFile(request) {
        const { entityId, ownerId, pathType, oldPath, newPath, assetInfo } = request;
        if (!oldPath || oldPath === newPath) {
            return;
        }
        this.ensureFolders(newPath);
        let move = await this.moveRepository.getByEntity(entityId, pathType);
        if (move) {
            this.logger.log(`Attempting to finish incomplete move: ${move.oldPath} => ${move.newPath}`);
            const isOldPathExists = await this.storageRepository.checkFileExists(move.oldPath);
            const isNewPathExists = await this.storageRepository.checkFileExists(move.newPath);
            const newPathCheck = isNewPathExists ? move.newPath : null;
            const actualPath = isOldPathExists ? move.oldPath : newPathCheck;
            if (!actualPath) {
                this.logger.warn('Unable to complete move. File does not exist at either location.');
                return;
            }
            const isFileAtNewLocation = actualPath === move.newPath;
            this.logger.log(`Found file at ${isFileAtNewLocation ? 'new' : 'old'} location`);
            if (isFileAtNewLocation &&
                !(await this.verifyNewPathContentsMatchesExpected(move.oldPath, move.newPath, assetInfo))) {
                this.logger.fatal(`Skipping move as file verification failed, old file is missing and new file is different to what was expected`);
                return;
            }
            move = await this.moveRepository.update(move.id, { id: move.id, oldPath: actualPath, newPath });
        }
        else {
            move = await this.moveRepository.create({ entityId, pathType, oldPath, newPath });
        }
        if (pathType === AssetPathType.Original && !assetInfo) {
            this.logger.warn(`Unable to complete move. Missing asset info for ${entityId}`);
            return;
        }
        if (move.oldPath !== newPath) {
            try {
                this.logger.debug(`Attempting to rename file: ${move.oldPath} => ${newPath}`);
                await this.storageRepository.rename(move.oldPath, newPath);
            }
            catch (error) {
                if (error.code !== 'EXDEV') {
                    this.logger.warn(`Unable to complete move. Error renaming file with code ${error.code} and message: ${error.message}`);
                    return;
                }
                this.logger.debug(`Unable to rename file. Falling back to copy, verify and delete`);
                await this.storageRepository.copyFile(move.oldPath, newPath);
                if (!(await this.verifyNewPathContentsMatchesExpected(move.oldPath, newPath, assetInfo))) {
                    this.logger.warn(`Skipping move due to file size mismatch`);
                    await this.storageRepository.unlink(newPath);
                    return;
                }
                const { atime, mtime } = await this.storageRepository.stat(move.oldPath);
                await this.storageRepository.utimes(newPath, atime, mtime);
                try {
                    await this.storageRepository.unlink(move.oldPath);
                }
                catch (error) {
                    this.logger.warn(`Unable to delete old file, it will now no longer be tracked by Immich: ${error.message}`);
                }
            }
        }
        await this.savePath(pathType, entityId, newPath, ownerId);
        await this.moveRepository.delete(move.id);
    }
    async verifyNewPathContentsMatchesExpected(oldPath, newPath, assetInfo) {
        const oldStat = await this.storageRepository.stat(oldPath);
        const newStat = await this.storageRepository.stat(newPath);
        const oldPathSize = assetInfo ? assetInfo.sizeInBytes : oldStat.size;
        const newPathSize = newStat.size;
        this.logger.debug(`File size check: ${newPathSize} === ${oldPathSize}`);
        if (newPathSize !== oldPathSize) {
            this.logger.warn(`Unable to complete move. File size mismatch: ${newPathSize} !== ${oldPathSize}`);
            return false;
        }
        const repos = {
            configRepo: this.configRepository,
            metadataRepo: this.systemMetadataRepository,
            logger: this.logger,
        };
        const config = await getConfig(repos, { withCache: true });
        if (assetInfo && config.storageTemplate.hashVerificationEnabled) {
            const { checksum } = assetInfo;
            const newChecksum = await this.cryptoRepository.hashFile(newPath);
            if (!newChecksum.equals(checksum)) {
                this.logger.warn(`Unable to complete move. File checksum mismatch: ${newChecksum.toString('base64')} !== ${checksum.toString('base64')}`);
                return false;
            }
            this.logger.debug(`File checksum check: ${newChecksum.toString('base64')} === ${checksum.toString('base64')}`);
        }
        return true;
    }
    ensureFolders(input) {
        this.storageRepository.mkdirSync(dirname(input));
    }
    removeEmptyDirs(folder) {
        return this.storageRepository.removeEmptyDirs(StorageCore.getBaseFolder(folder));
    }
    async getVideoInterfaces() {
        const [dri, mali] = await Promise.all([this.getDevices(), this.hasMaliOpenCL()]);
        return { dri, mali };
    }
    savePath(pathType, id, newPath, ownerId) {
        switch (pathType) {
            case AssetPathType.Original: {
                return this.assetRepository.update({ id, originalPath: newPath });
            }
            case AssetFileType.FullSize:
            case AssetFileType.EncodedVideo:
            case AssetFileType.Thumbnail:
            case AssetFileType.Preview:
            case AssetFileType.Sidecar:
            case AssetPathType.EncodedVideo: {
                return this.assetRepository.upsertFile({ assetId: id, type: pathType, path: newPath });
            }
            case PersonPathType.Face: {
                if (!ownerId) {
                    this.logger.warn('Unable to save person path without an owner');
                    return;
                }
                return this.personRepository.update({ ownerId, personGroupId: id, thumbnailPath: newPath });
            }
            case UserPathType.Profile: {
                this.logger.warn('Unexpected path type:', pathType);
                return;
            }
        }
    }
    static getNestedFolder(folder, ownerId, filename) {
        return join(StorageCore.getFolderLocation(folder, ownerId), filename.slice(0, 2), filename.slice(2, 4));
    }
    static getNestedPath(folder, ownerId, filename) {
        return join(StorageCore.getNestedFolder(folder, ownerId, filename), filename);
    }
    async getDevices() {
        try {
            return await this.storageRepository.readdir('/dev/dri');
        }
        catch {
            this.logger.debug('No devices found in /dev/dri.');
            return [];
        }
    }
    async hasMaliOpenCL() {
        try {
            const [maliIcdStat, maliDeviceStat] = await Promise.all([
                this.storageRepository.stat('/etc/OpenCL/vendors/mali.icd'),
                this.storageRepository.stat('/dev/mali0'),
            ]);
            return maliIcdStat.isFile() && maliDeviceStat.isCharacterDevice();
        }
        catch {
            this.logger.debug('OpenCL not available for transcoding, so RKMPP acceleration will use CPU tonemapping');
            return false;
        }
    }
}
//# sourceMappingURL=storage.core.js.map
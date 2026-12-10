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
import handlebar from 'handlebars';
import { DateTime } from 'luxon';
import path from 'node:path';
import sanitize from 'sanitize-filename';
import { StorageCore } from "../cores/storage.core.js";
import { OnEvent, OnJob } from "../decorators.js";
import { AssetFileType, AssetPathType, AssetType, DatabaseLock, JobName, JobStatus, QueueName, StorageFolder, } from "../enum.js";
import { BaseService } from "./base.service.js";
import { getAssetFile } from "../utils/asset.util.js";
import { getFilenameExtension, getLivePhotoMotionFilename } from "../utils/file.js";
const storageTokens = {
    secondOptions: ['s', 'ss', 'SSS'],
    minuteOptions: ['m', 'mm'],
    dayOptions: ['d', 'dd'],
    weekOptions: ['W', 'WW'],
    hourOptions: ['h', 'hh', 'H', 'HH'],
    yearOptions: ['y', 'yy'],
    monthOptions: ['M', 'MM', 'MMM', 'MMMM'],
};
const storagePresets = [
    '{{y}}/{{y}}-{{MM}}-{{dd}}/{{filename}}',
    '{{y}}/{{MM}}-{{dd}}/{{filename}}',
    '{{y}}/{{MMMM}}-{{dd}}/{{filename}}',
    '{{y}}/{{MM}}/{{filename}}',
    '{{y}}/{{#if album}}{{album}}{{else}}Other/{{MM}}{{/if}}/{{filename}}',
    '{{#if album}}{{album-startDate-y}}/{{album}}{{else}}{{y}}/Other/{{MM}}{{/if}}/{{filename}}',
    '{{y}}/{{MMM}}/{{filename}}',
    '{{y}}/{{MMMM}}/{{filename}}',
    '{{y}}/{{MM}}/{{dd}}/{{filename}}',
    '{{y}}/{{MMMM}}/{{dd}}/{{filename}}',
    '{{y}}/{{y}}-{{MM}}/{{y}}-{{MM}}-{{dd}}/{{filename}}',
    '{{y}}-{{MM}}-{{dd}}/{{filename}}',
    '{{y}}-{{MMM}}-{{dd}}/{{filename}}',
    '{{y}}-{{MMMM}}-{{dd}}/{{filename}}',
    '{{y}}/{{y}}-{{MM}}/{{filename}}',
    '{{y}}/{{y}}-{{WW}}/{{filename}}',
    '{{y}}/{{y}}-{{MM}}-{{dd}}/{{assetId}}',
    '{{y}}/{{y}}-{{MM}}/{{assetId}}',
    '{{y}}/{{y}}-{{WW}}/{{assetId}}',
    '{{album}}/{{filename}}',
    '{{make}}/{{model}}/{{lensModel}}/{{filename}}',
];
let StorageTemplateService = class StorageTemplateService extends BaseService {
    _template = null;
    get template() {
        if (!this._template) {
            throw new Error('Template not initialized');
        }
        return this._template;
    }
    onConfigInit({ newConfig }) {
        const template = newConfig.storageTemplate.template;
        if (this._template && template === this.template.raw) {
            return;
        }
        this.logger.debug(`Compiling new storage template: ${template}`);
        this._template = this.compile(template);
    }
    onConfigUpdate({ newConfig }) {
        this.onConfigInit({ newConfig });
    }
    onConfigValidate({ newConfig }) {
        try {
            const { compiled } = this.compile(newConfig.storageTemplate.template);
            this.render(compiled, {
                asset: {
                    fileCreatedAt: new Date(),
                    originalPath: '/upload/test/IMG_123.jpg',
                    type: AssetType.Image,
                    id: 'd587e44b-f8c0-4832-9ba3-43268bbf5d4e',
                },
                filename: 'IMG_123',
                extension: 'jpg',
                albumName: 'album',
                albumStartDate: new Date(),
                albumEndDate: new Date(),
                make: 'FUJIFILM',
                model: 'X-T50',
                lensModel: 'XF27mm F2.8 R WR',
            });
        }
        catch (error) {
            this.logger.warn(`Storage template validation failed: ${JSON.stringify(error)}`);
            throw new Error('Invalid storage template', { cause: error });
        }
    }
    getStorageTemplateOptions() {
        return { ...storageTokens, presetOptions: storagePresets };
    }
    async onAssetMetadataExtracted({ source, assetId }) {
        await this.jobRepository.queue({ name: JobName.StorageTemplateMigrationSingle, data: { source, id: assetId } });
    }
    async handleMigrationSingle({ id }) {
        const config = await this.getConfig({ withCache: true });
        const isStorageTemplateEnabled = config.storageTemplate.enabled;
        if (!isStorageTemplateEnabled) {
            return JobStatus.Skipped;
        }
        const asset = await this.assetJobRepository.getForStorageTemplateJob(id);
        if (!asset) {
            return JobStatus.Failed;
        }
        const user = await this.userRepository.get(asset.ownerId, {});
        const storageLabel = user?.storageLabel || null;
        const filename = asset.originalFileName || asset.id;
        await this.moveAsset(asset, { storageLabel, filename });
        if (asset.livePhotoVideoId) {
            const livePhotoVideo = await this.assetJobRepository.getForStorageTemplateJob(asset.livePhotoVideoId, {
                includeHidden: true,
            });
            if (!livePhotoVideo) {
                return JobStatus.Failed;
            }
            const motionFilename = getLivePhotoMotionFilename(filename, livePhotoVideo.originalPath);
            await this.moveAsset(livePhotoVideo, { storageLabel, filename: motionFilename }, asset);
        }
        return JobStatus.Success;
    }
    async handleMigration() {
        this.logger.log('Starting storage template migration');
        const { storageTemplate } = await this.getConfig({ withCache: true });
        const { enabled } = storageTemplate;
        if (!enabled) {
            this.logger.log('Storage template migration disabled, skipping');
            return JobStatus.Skipped;
        }
        await this.moveRepository.cleanMoveHistory();
        const assets = this.assetJobRepository.streamForStorageTemplateJob();
        const users = await this.userRepository.getList();
        for await (const asset of assets) {
            const user = users.find((user) => user.id === asset.ownerId);
            const storageLabel = user?.storageLabel || null;
            const filename = asset.originalFileName || asset.id;
            await this.moveAsset(asset, { storageLabel, filename });
            if (!asset.livePhotoVideoId) {
                continue;
            }
            const livePhotoVideo = await this.assetJobRepository.getForStorageTemplateJob(asset.livePhotoVideoId, {
                includeHidden: true,
            });
            if (!livePhotoVideo) {
                continue;
            }
            const motionFilename = getLivePhotoMotionFilename(filename, livePhotoVideo.originalPath);
            await this.moveAsset(livePhotoVideo, { storageLabel, filename: motionFilename }, asset);
        }
        this.logger.debug('Cleaning up empty directories...');
        const libraryFolder = StorageCore.getBaseFolder(StorageFolder.Library);
        await this.storageRepository.removeEmptyDirs(libraryFolder);
        this.logger.log('Finished storage template migration');
        return JobStatus.Success;
    }
    async handleMoveHistoryCleanup({ assetId }) {
        this.logger.debug(`Cleaning up move history for asset ${assetId}`);
        await this.moveRepository.cleanMoveHistorySingle(assetId);
    }
    async moveAsset(asset, metadata, stillPhoto) {
        if (asset.isExternal || StorageCore.isAndroidMotionPath(asset.originalPath)) {
            return;
        }
        return this.databaseRepository.withLock(DatabaseLock.StorageTemplateMigration, async () => {
            const { id, originalPath, checksum, fileSizeInByte } = asset;
            const oldPath = originalPath;
            const newPath = await this.getTemplatePath(asset, metadata, stillPhoto);
            if (!fileSizeInByte) {
                this.logger.error(`Asset ${id} missing exif info, skipping storage template migration`);
                return;
            }
            try {
                await this.storageCore.moveFile({
                    entityId: id,
                    pathType: AssetPathType.Original,
                    oldPath,
                    newPath,
                    assetInfo: { sizeInBytes: fileSizeInByte, checksum },
                });
                const sidecarPath = getAssetFile(asset.files, AssetFileType.Sidecar, { isEdited: false })?.path;
                if (sidecarPath) {
                    await this.storageCore.moveFile({
                        entityId: id,
                        pathType: AssetFileType.Sidecar,
                        oldPath: sidecarPath,
                        newPath: `${newPath}.xmp`,
                    });
                }
            }
            catch (error) {
                this.logger.error(`Problem applying storage template`, error?.stack, { id, oldPath, newPath });
            }
        });
    }
    async getTemplatePath(asset, metadata, stillPhoto = asset) {
        const { storageLabel, filename } = metadata;
        try {
            const filenameWithoutExtension = path.basename(filename, getFilenameExtension(filename));
            const source = asset.originalPath;
            let extension = getFilenameExtension(source).split('.').pop();
            const sanitized = sanitize(path.basename(filenameWithoutExtension, `.${extension}`));
            extension = extension?.toLowerCase();
            const rootPath = StorageCore.getLibraryFolder({ id: asset.ownerId, storageLabel });
            switch (extension) {
                case 'jpeg':
                case 'jpe': {
                    extension = 'jpg';
                    break;
                }
                case 'tif': {
                    extension = 'tiff';
                    break;
                }
                case '3gpp': {
                    extension = '3gp';
                    break;
                }
                case 'mpeg':
                case 'mpe': {
                    extension = 'mpg';
                    break;
                }
                case 'm2ts':
                case 'm2t': {
                    extension = 'mts';
                    break;
                }
            }
            let albumName = null;
            let albumStartDate = null;
            let albumEndDate = null;
            const assetForMetadata = stillPhoto;
            if (this.template.needsAlbum) {
                const albums = await this.albumRepository.getByAssetId(assetForMetadata.ownerId, assetForMetadata.id);
                const album = albums?.[0];
                if (album) {
                    albumName = album.albumName || null;
                    if (this.template.needsAlbumMetadata) {
                        const [metadata] = await this.albumRepository.getMetadataForIds([album.id]);
                        albumStartDate = metadata?.startDate || null;
                        albumEndDate = metadata?.endDate || null;
                    }
                }
            }
            const storagePath = this.render(this.template.compiled, {
                asset: assetForMetadata,
                filename: sanitized,
                extension,
                albumName,
                albumStartDate,
                albumEndDate,
                make: assetForMetadata.make,
                model: assetForMetadata.model,
                lensModel: assetForMetadata.lensModel,
            });
            const fullPath = path.normalize(path.join(rootPath, storagePath));
            let destination = `${fullPath}.${extension}`;
            const relativePath = path.relative(rootPath, fullPath);
            if (!relativePath ||
                relativePath === '..' ||
                relativePath.startsWith(`..${path.sep}`) ||
                path.isAbsolute(relativePath)) {
                this.logger.warn(`Skipped attempt to access an invalid path: ${fullPath}. Path should be inside ${rootPath}`);
                return source;
            }
            if (source === destination) {
                return source;
            }
            if (source.startsWith(fullPath) && source.endsWith(`.${extension}`)) {
                const diff = source.replace(fullPath, '').replace(`.${extension}`, '');
                const hasDuplicationAnnotation = /^\+\d+$/.test(diff);
                if (hasDuplicationAnnotation) {
                    return source;
                }
            }
            let duplicateCount = 0;
            while (true) {
                const isExists = await this.storageRepository.checkFileExists(destination);
                if (!isExists) {
                    break;
                }
                duplicateCount++;
                destination = `${fullPath}+${duplicateCount}.${extension}`;
            }
            return destination;
        }
        catch (error) {
            this.logger.error(`Unable to get template path for ${filename}: ${error}`);
            return asset.originalPath;
        }
    }
    compile(template) {
        return {
            raw: template,
            compiled: handlebar.compile(template, { knownHelpers: undefined, strict: true }),
            needsAlbum: template.includes('album'),
            needsAlbumMetadata: template.includes('album-startDate') || template.includes('album-endDate'),
        };
    }
    render(template, options) {
        const { filename, extension, asset, albumName, albumStartDate, albumEndDate, make, model, lensModel } = options;
        const substitutions = {
            filename,
            ext: extension,
            filetype: asset.type === AssetType.Image ? 'IMG' : 'VID',
            filetypefull: asset.type === AssetType.Image ? 'IMAGE' : 'VIDEO',
            assetId: asset.id,
            assetIdShort: asset.id.slice(-12),
            album: (albumName && sanitize(albumName.replaceAll(/\.+/g, ''))) || '',
            make: sanitize(make ?? ''),
            model: sanitize(model ?? ''),
            lensModel: sanitize(lensModel ?? ''),
        };
        const dt = DateTime.fromJSDate(asset.fileCreatedAt);
        for (const token of Object.values(storageTokens).flat()) {
            substitutions[token] = dt.toFormat(token);
            if (!albumName) {
                continue;
            }
            substitutions['album-startDate-' + token] = albumStartDate
                ? DateTime.fromJSDate(albumStartDate).toFormat(token)
                : '';
            substitutions['album-endDate-' + token] = albumEndDate ? DateTime.fromJSDate(albumEndDate).toFormat(token) : '';
        }
        return template(substitutions).replaceAll(/\/{2,}/gm, '/');
    }
};
__decorate([
    OnEvent({ name: 'ConfigInit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StorageTemplateService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StorageTemplateService.prototype, "onConfigUpdate", null);
__decorate([
    OnEvent({ name: 'ConfigValidate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StorageTemplateService.prototype, "onConfigValidate", null);
__decorate([
    OnEvent({ name: 'AssetMetadataExtracted' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StorageTemplateService.prototype, "onAssetMetadataExtracted", null);
__decorate([
    OnJob({ name: JobName.StorageTemplateMigrationSingle, queue: QueueName.StorageTemplateMigration }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StorageTemplateService.prototype, "handleMigrationSingle", null);
__decorate([
    OnJob({ name: JobName.StorageTemplateMigration, queue: QueueName.StorageTemplateMigration }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StorageTemplateService.prototype, "handleMigration", null);
__decorate([
    OnEvent({ name: 'AssetDelete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StorageTemplateService.prototype, "handleMoveHistoryCleanup", null);
StorageTemplateService = __decorate([
    Injectable()
], StorageTemplateService);
export { StorageTemplateService };
//# sourceMappingURL=storage-template.service.js.map
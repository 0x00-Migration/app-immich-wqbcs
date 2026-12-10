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
import { R_OK } from 'node:constants';
import path, { isAbsolute, parse } from 'node:path';
import picomatch from 'picomatch';
import { JOBS_LIBRARY_PAGINATION_SIZE } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { OnEvent, OnJob } from "../decorators.js";
import { ValidateLibraryImportPathResponseDto, mapLibrary, } from "../dtos/library.dto.js";
import { AssetStatus, AssetType, ChecksumAlgorithm, CronJob, DatabaseLock, ImmichWorker, JobName, JobStatus, QueueName, } from "../enum.js";
import { AssetSyncResult } from "../repositories/library.repository.js";
import { BaseService } from "./base.service.js";
import { mimeTypes } from "../utils/mime-types.js";
import { batched, createLibraryMatcher, findOrFail, handlePromiseError } from "../utils/misc.js";
let LibraryService = class LibraryService extends BaseService {
    watchLibraries = false;
    lock = false;
    watchers = {};
    async onConfigInit({ newConfig: { library: { watch, scan }, }, }) {
        this.lock = await this.databaseRepository.tryLock(DatabaseLock.Library);
        this.watchLibraries = this.lock && watch.enabled;
        if (this.lock) {
            this.cronRepository.create({
                name: CronJob.LibraryScan,
                expression: scan.cronExpression,
                onTick: () => handlePromiseError(this.jobRepository.queue({ name: JobName.LibraryScanQueueAll }), this.logger),
                start: scan.enabled,
            });
        }
        if (this.watchLibraries) {
            await this.watchAll();
        }
    }
    async onConfigUpdate({ newConfig: { library } }) {
        if (!this.lock) {
            return;
        }
        this.cronRepository.update({
            name: CronJob.LibraryScan,
            expression: library.scan.cronExpression,
            start: library.scan.enabled,
        });
        if (library.watch.enabled === this.watchLibraries) {
            return;
        }
        this.watchLibraries = library.watch.enabled;
        await (this.watchLibraries ? this.watchAll() : this.unwatchAll());
    }
    async watch(id) {
        if (!this.watchLibraries) {
            return false;
        }
        const library = await this.findOrFail(id);
        if (library.importPaths.length === 0) {
            return false;
        }
        await this.unwatch(id);
        this.logger.log(`Starting to watch library ${library.id} with import path(s) ${library.importPaths}`);
        const matcher = picomatch(`**/*{${mimeTypes.getSupportedFileExtensions().join(',')}}`, {
            nocase: true,
            ignore: library.exclusionPatterns,
        });
        let _resolve;
        const ready$ = new Promise((resolve) => (_resolve = resolve));
        const handler = async (event, path) => {
            if (matcher(path)) {
                this.logger.debug(`File ${event} event received for ${path} in library ${library.id}`);
                await this.jobRepository.queue({
                    name: JobName.LibrarySyncFiles,
                    data: { libraryId: library.id, paths: [path] },
                });
            }
            else {
                this.logger.verbose(`Ignoring file ${event} event for ${path} in library ${library.id}`);
            }
        };
        const deletionHandler = async (path) => {
            this.logger.debug(`File unlink event received for ${path} in library ${library.id}`);
            await this.jobRepository.queue({
                name: JobName.LibraryRemoveAsset,
                data: { libraryId: library.id, paths: [path] },
            });
        };
        this.watchers[id] = this.storageRepository.watch(library.importPaths, {
            usePolling: false,
            ignoreInitial: true,
            ignored: library.exclusionPatterns,
            awaitWriteFinish: {
                stabilityThreshold: 5000,
                pollInterval: 1000,
            },
        }, {
            onReady: () => _resolve(),
            onAdd: (path) => {
                return handlePromiseError(handler('add', path), this.logger);
            },
            onChange: (path) => {
                return handlePromiseError(handler('change', path), this.logger);
            },
            onUnlink: (path) => {
                return handlePromiseError(deletionHandler(path), this.logger);
            },
            onError: (error) => {
                this.logger.error(`Library watcher for library ${library.id} encountered error: ${error}`);
            },
        });
        await ready$;
        return true;
    }
    async unwatch(id) {
        if (!Object.hasOwn(this.watchers, id)) {
            return;
        }
        await this.watchers[id]();
        delete this.watchers[id];
    }
    async onShutdown() {
        await this.unwatchAll();
    }
    async unwatchAll() {
        if (!this.lock) {
            return false;
        }
        for (const id in this.watchers) {
            await this.unwatch(id);
        }
    }
    async watchAll() {
        if (!this.lock) {
            return false;
        }
        const libraries = await this.libraryRepository.getAll(false);
        for (const library of libraries) {
            await this.watch(library.id);
        }
    }
    async getStatistics(id) {
        const statistics = await this.libraryRepository.getStatistics(id);
        if (!statistics) {
            throw new BadRequestException(`Library ${id} not found`);
        }
        return statistics;
    }
    async get(id) {
        const library = await this.findOrFail(id);
        return mapLibrary(library);
    }
    async getAll() {
        const libraries = await this.libraryRepository.getAll(false);
        return libraries.map((library) => mapLibrary(library));
    }
    async handleQueueCleanup() {
        this.logger.log('Checking for any libraries pending deletion...');
        const pendingDeletions = await this.libraryRepository.getAllDeleted();
        if (pendingDeletions.length > 0) {
            const libraryString = pendingDeletions.length === 1 ? 'library' : 'libraries';
            this.logger.log(`Found ${pendingDeletions.length} ${libraryString} pending deletion, cleaning up...`);
            await this.jobRepository.queueAll(pendingDeletions.map((libraryToDelete) => ({ name: JobName.LibraryDelete, data: { id: libraryToDelete.id } })));
        }
        return JobStatus.Success;
    }
    async create(dto) {
        const library = await this.libraryRepository.create({
            ownerId: dto.ownerId,
            name: dto.name ?? 'New External Library',
            importPaths: dto.importPaths ?? [],
            exclusionPatterns: dto.exclusionPatterns ?? [
                '**/@eaDir/**',
                '**/._*',
                '**/#recycle/**',
                '**/#snapshot/**',
                '**/.stversions/**',
                '**/.stfolder/**',
            ],
        });
        await this.eventRepository.emit('LibraryCreate');
        return mapLibrary(library);
    }
    async handleSyncFiles(job) {
        const library = await this.libraryRepository.get(job.libraryId);
        if (!library) {
            this.logger.debug(`Library ${job.libraryId} not found, skipping file import`);
            return JobStatus.Failed;
        }
        if (library.deletedAt) {
            this.logger.debug(`Library ${job.libraryId} is deleted, won't import assets into it`);
            return JobStatus.Failed;
        }
        const assetImports = [];
        await Promise.all(job.paths.map(async (path) => {
            try {
                const asset = await this.processEntity(path, library.ownerId, job.libraryId);
                assetImports.push(asset);
            }
            catch (error) {
                this.logger.error(`Error processing ${path} for library ${job.libraryId}: ${error}`);
            }
        }));
        const assetIds = await this.assetRepository.createAll(assetImports);
        const progressMessage = job.progressCounter && job.totalAssets
            ? `(${job.progressCounter} of ${job.totalAssets})`
            : `(${job.progressCounter} done so far)`;
        this.logger.log(`Imported ${assetIds.length} ${progressMessage} file(s) into library ${job.libraryId}`);
        await Promise.all(assetIds.map((assetId) => this.eventRepository.emit('AssetCreate', { asset: { id: assetId, ownerId: library.ownerId } })));
        await this.queuePostSyncJobs(assetIds);
        return JobStatus.Success;
    }
    async validateImportPath(importPath) {
        const validation = new ValidateLibraryImportPathResponseDto();
        validation.importPath = importPath;
        validation.isValid = false;
        if (StorageCore.isImmichPath(importPath)) {
            validation.message = 'Cannot use media upload folder for external libraries';
            return validation;
        }
        if (!isAbsolute(importPath)) {
            validation.message = `Import path must be absolute, try ${path.resolve(importPath)}`;
            return validation;
        }
        try {
            const stat = await this.storageRepository.stat(importPath);
            if (!stat.isDirectory()) {
                validation.message = 'Not a directory';
                return validation;
            }
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                validation.message = 'Path does not exist (ENOENT)';
                return validation;
            }
            validation.message = String(error);
            return validation;
        }
        const isAccess = await this.storageRepository.checkFileExists(importPath, R_OK);
        if (!isAccess) {
            validation.message = 'Lacking read permission for folder';
            return validation;
        }
        validation.isValid = true;
        return validation;
    }
    async validate(id, dto) {
        const importPaths = await Promise.all((dto.importPaths || []).map((importPath) => this.validateImportPath(importPath)));
        return { importPaths };
    }
    async update(id, dto) {
        await this.findOrFail(id);
        if (dto.importPaths) {
            const validation = await this.validate(id, { importPaths: dto.importPaths });
            if (validation.importPaths) {
                for (const path of validation.importPaths) {
                    if (!path.isValid) {
                        throw new BadRequestException(`Invalid import path: ${path.message}`);
                    }
                }
            }
        }
        const library = await this.libraryRepository.update(id, dto);
        await this.eventRepository.emit('LibraryUpdate');
        return mapLibrary(library);
    }
    async delete(id) {
        await this.findOrFail(id);
        if (this.watchLibraries) {
            await this.unwatch(id);
        }
        await this.libraryRepository.softDelete(id);
        await this.jobRepository.queue({ name: JobName.LibraryDelete, data: { id } });
        await this.eventRepository.emit('LibraryDelete');
    }
    async handleDeleteLibrary(job) {
        const libraryId = job.id;
        await this.assetRepository.updateByLibraryId(libraryId, { deletedAt: new Date() });
        this.logger.debug(`Will delete all assets in library ${libraryId}`);
        let hasAssets = false;
        for await (const assets of batched(this.libraryRepository.streamAssetIds(libraryId), JOBS_LIBRARY_PAGINATION_SIZE)) {
            this.logger.debug(`Queueing deletion of ${assets.length} asset(s) in library ${libraryId}`);
            await this.jobRepository.queueAll(assets.map((asset) => ({ name: JobName.AssetDelete, data: { id: asset.id, deleteOnDisk: false } })));
            hasAssets = true;
        }
        if (!hasAssets) {
            this.logger.log(`Deleting library ${libraryId}`);
            await this.libraryRepository.delete(libraryId);
        }
        return JobStatus.Success;
    }
    async processEntity(filePath, ownerId, libraryId) {
        const assetPath = path.normalize(filePath);
        const stat = await this.storageRepository.stat(assetPath);
        return {
            ownerId,
            libraryId,
            checksum: this.cryptoRepository.hashSha1(`path:${assetPath}`),
            checksumAlgorithm: ChecksumAlgorithm.sha1Path,
            originalPath: assetPath,
            fileCreatedAt: stat.mtime,
            fileModifiedAt: stat.mtime,
            localDateTime: stat.mtime,
            type: mimeTypes.isVideo(assetPath) ? AssetType.Video : AssetType.Image,
            originalFileName: parse(assetPath).base,
            isExternal: true,
            livePhotoVideoId: null,
        };
    }
    async queuePostSyncJobs(assetIds) {
        this.logger.debug(`Queuing sidecar discovery for ${assetIds.length} asset(s)`);
        await this.jobRepository.queueAll(assetIds.map((assetId) => ({
            name: JobName.SidecarCheck,
            data: { id: assetId, source: 'upload' },
        })));
    }
    async queueScan(id) {
        await this.findOrFail(id);
        this.logger.log(`Starting to scan library ${id}`);
        await this.jobRepository.queue({
            name: JobName.LibrarySyncFilesQueueAll,
            data: {
                id,
            },
        });
        await this.jobRepository.queue({ name: JobName.LibrarySyncAssetsQueueAll, data: { id } });
    }
    async handleQueueScanAll() {
        this.logger.log(`Initiating scan of all external libraries...`);
        await this.jobRepository.queue({ name: JobName.LibraryDeleteCheck, data: {} });
        const libraries = await this.libraryRepository.getAll(true);
        await this.jobRepository.queueAll(libraries.map((library) => ({
            name: JobName.LibrarySyncFilesQueueAll,
            data: {
                id: library.id,
            },
        })));
        await this.jobRepository.queueAll(libraries.map((library) => ({
            name: JobName.LibrarySyncAssetsQueueAll,
            data: {
                id: library.id,
            },
        })));
        return JobStatus.Success;
    }
    async handleSyncAssets(job) {
        const assets = await this.assetJobRepository.getForSyncAssets(job.assetIds);
        const isInLibrary = createLibraryMatcher(job);
        const assetIdsToOffline = [];
        const trashedAssetIdsToOffline = [];
        const assetIdsToOnline = [];
        const trashedAssetIdsToOnline = [];
        const assetIdsToUpdate = [];
        this.logger.debug(`Checking batch of ${assets.length} existing asset(s) in library ${job.libraryId}`);
        const stats = await Promise.all(assets.map((asset) => this.storageRepository.stat(asset.originalPath).catch(() => null)));
        for (let i = 0; i < assets.length; i++) {
            const asset = assets[i];
            const stat = stats[i];
            const action = this.checkExistingAsset(asset, stat);
            switch (action) {
                case AssetSyncResult.DO_NOTHING: {
                    break;
                }
                case AssetSyncResult.OFFLINE: {
                    if (asset.status === AssetStatus.Trashed) {
                        trashedAssetIdsToOffline.push(asset.id);
                    }
                    else {
                        assetIdsToOffline.push(asset.id);
                    }
                    break;
                }
                case AssetSyncResult.UPDATE: {
                    assetIdsToUpdate.push(asset.id);
                    break;
                }
                case AssetSyncResult.CHECK_OFFLINE: {
                    if (!isInLibrary(asset.originalPath)) {
                        this.logger.verbose(`Offline asset ${asset.originalPath} is still not in any import path or covered by an exclusion pattern, keeping offline in library ${job.libraryId}`);
                        break;
                    }
                    this.logger.debug(`Offline asset ${asset.originalPath} is now online in library ${job.libraryId}`);
                    if (asset.status === AssetStatus.Trashed) {
                        trashedAssetIdsToOnline.push(asset.id);
                    }
                    else {
                        assetIdsToOnline.push(asset.id);
                    }
                    break;
                }
            }
        }
        const promises = [];
        if (assetIdsToOffline.length > 0) {
            promises.push(this.assetRepository.updateAll(assetIdsToOffline, { isOffline: true, deletedAt: new Date() }));
        }
        if (trashedAssetIdsToOffline.length > 0) {
            promises.push(this.assetRepository.updateAll(trashedAssetIdsToOffline, { isOffline: true }));
        }
        if (assetIdsToOnline.length > 0) {
            promises.push(this.assetRepository.updateAll(assetIdsToOnline, { isOffline: false, deletedAt: null }));
        }
        if (trashedAssetIdsToOnline.length > 0) {
            promises.push(this.assetRepository.updateAll(trashedAssetIdsToOnline, { isOffline: false }));
        }
        if (assetIdsToUpdate.length > 0) {
            promises.push(this.queuePostSyncJobs(assetIdsToUpdate));
        }
        await Promise.all(promises);
        const remainingCount = assets.length - assetIdsToOffline.length - assetIdsToUpdate.length - assetIdsToOnline.length;
        const cumulativePercentage = ((100 * job.progressCounter) / job.totalAssets).toFixed(1);
        this.logger.log(`Checked existing asset(s): ${assetIdsToOffline.length + trashedAssetIdsToOffline.length} offlined, ${assetIdsToOnline.length + trashedAssetIdsToOnline.length} onlined, ${assetIdsToUpdate.length} updated, ${remainingCount} unchanged of current batch of ${assets.length} (Total progress: ${job.progressCounter} of ${job.totalAssets}, ${cumulativePercentage} %) in library ${job.libraryId}.`);
        return JobStatus.Success;
    }
    checkExistingAsset(asset, stat) {
        if (!stat) {
            if (asset.isOffline) {
                this.logger.verbose(`Asset ${asset.originalPath} is still not accessible, keeping offline in library ${asset.libraryId}`);
                return AssetSyncResult.DO_NOTHING;
            }
            this.logger.debug(`Asset ${asset.originalPath} is no longer on disk or is inaccessible because of permissions, marking offline in library ${asset.libraryId}`);
            return AssetSyncResult.OFFLINE;
        }
        if (asset.isOffline && asset.status !== AssetStatus.Deleted) {
            return AssetSyncResult.CHECK_OFFLINE;
        }
        if (stat.mtime.valueOf() !== asset.fileModifiedAt.valueOf()) {
            this.logger.verbose(`Asset ${asset.originalPath} needs metadata extraction in library ${asset.libraryId}`);
            return AssetSyncResult.UPDATE;
        }
        return AssetSyncResult.DO_NOTHING;
    }
    async handleQueueSyncFiles(job) {
        const library = await this.libraryRepository.get(job.id);
        if (!library) {
            this.logger.debug(`Library ${job.id} not found, skipping refresh`);
            return JobStatus.Skipped;
        }
        this.logger.debug(`Validating import paths for library ${library.id}...`);
        const validImportPaths = [];
        for (const importPath of library.importPaths) {
            const validation = await this.validateImportPath(importPath);
            if (validation.isValid) {
                validImportPaths.push(path.normalize(importPath));
            }
            else {
                this.logger.warn(`Skipping invalid import path: ${importPath}. Reason: ${validation.message}`);
            }
        }
        if (validImportPaths.length === 0) {
            this.logger.warn(`No valid import paths found for library ${library.id}`);
            return JobStatus.Skipped;
        }
        const pathsOnDisk = this.storageRepository.walk({
            pathsToCrawl: validImportPaths,
            includeHidden: false,
            exclusionPatterns: library.exclusionPatterns,
            take: JOBS_LIBRARY_PAGINATION_SIZE,
        });
        let importCount = 0;
        let crawlCount = 0;
        this.logger.log(`Starting disk crawl of ${validImportPaths.length} import path(s) for library ${library.id}...`);
        for await (const pathBatch of pathsOnDisk) {
            crawlCount += pathBatch.length;
            const paths = await this.assetRepository.filterNewExternalAssetPaths(library.id, pathBatch);
            if (paths.length > 0) {
                importCount += paths.length;
                await this.jobRepository.queue({
                    name: JobName.LibrarySyncFiles,
                    data: {
                        libraryId: library.id,
                        paths,
                        progressCounter: crawlCount,
                    },
                });
            }
            this.logger.log(`Crawled ${crawlCount} file(s) so far: ${paths.length} of current batch of ${pathBatch.length} will be imported to library ${library.id}...`);
        }
        this.logger.log(`Finished disk crawl, ${crawlCount} file(s) found on disk and queued ${importCount} file(s) for import into ${library.id}`);
        await this.libraryRepository.update(job.id, { refreshedAt: new Date() });
        return JobStatus.Success;
    }
    async handleAssetRemoval(job) {
        this.logger.verbose(`Deleting asset(s) ${job.paths} from library ${job.libraryId}`);
        for (const assetPath of job.paths) {
            const asset = await this.assetRepository.getByLibraryIdAndOriginalPath(job.libraryId, assetPath);
            if (asset) {
                await this.assetRepository.remove(asset);
            }
        }
        return JobStatus.Success;
    }
    async handleQueueSyncAssets(job) {
        const library = await this.libraryRepository.get(job.id);
        if (!library) {
            return JobStatus.Skipped;
        }
        const assetCount = await this.assetRepository.getLibraryAssetCount(job.id);
        if (!assetCount) {
            this.logger.log(`Library ${library.id} is empty, no need to check assets`);
            return JobStatus.Success;
        }
        this.logger.log(`Checking ${assetCount} asset(s) against import paths and exclusion patterns in library ${library.id}...`);
        const affectedAssetCount = await this.assetRepository.detectOfflineExternalAssets(library.id, createLibraryMatcher(library));
        this.logger.log(`${affectedAssetCount} asset(s) out of ${assetCount} were offlined due to import paths and/or exclusion pattern(s) in library ${library.id}`);
        if (affectedAssetCount === assetCount) {
            return JobStatus.Success;
        }
        this.logger.log(`Scanning library ${library.id} for assets missing from disk...`);
        let count = 0;
        const existingAssets = this.libraryRepository.streamAssetIds(library.id);
        for await (const assets of batched(existingAssets, JOBS_LIBRARY_PAGINATION_SIZE)) {
            count += assets.length;
            await this.jobRepository.queue({
                name: JobName.LibrarySyncAssets,
                data: {
                    libraryId: library.id,
                    importPaths: library.importPaths,
                    exclusionPatterns: library.exclusionPatterns,
                    assetIds: assets.map(({ id }) => id),
                    progressCounter: count,
                    totalAssets: assetCount,
                },
            });
            const completePercentage = ((100 * count) / assetCount).toFixed(1);
            this.logger.log(`Queued check of ${count} of ${assetCount} (${completePercentage} %) existing asset(s) so far in library ${library.id}`);
        }
        this.logger.log(`Finished queuing ${count} asset check(s) for library ${library.id}`);
        return JobStatus.Success;
    }
    findOrFail(id) {
        return findOrFail(() => this.libraryRepository.get(id), 'Library');
    }
};
__decorate([
    OnEvent({ name: 'ConfigInit', workers: [ImmichWorker.Microservices] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "onConfigUpdate", null);
__decorate([
    OnEvent({ name: 'AppShutdown' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "onShutdown", null);
__decorate([
    OnJob({ name: JobName.LibraryDeleteCheck, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleQueueCleanup", null);
__decorate([
    OnJob({ name: JobName.LibrarySyncFiles, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleSyncFiles", null);
__decorate([
    OnJob({ name: JobName.LibraryDelete, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleDeleteLibrary", null);
__decorate([
    OnJob({ name: JobName.LibraryScanQueueAll, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleQueueScanAll", null);
__decorate([
    OnJob({ name: JobName.LibrarySyncAssets, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleSyncAssets", null);
__decorate([
    OnJob({ name: JobName.LibrarySyncFilesQueueAll, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleQueueSyncFiles", null);
__decorate([
    OnJob({ name: JobName.LibraryRemoveAsset, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleAssetRemoval", null);
__decorate([
    OnJob({ name: JobName.LibrarySyncAssetsQueueAll, queue: QueueName.Library }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LibraryService.prototype, "handleQueueSyncAssets", null);
LibraryService = __decorate([
    Injectable()
], LibraryService);
export { LibraryService };
//# sourceMappingURL=library.service.js.map
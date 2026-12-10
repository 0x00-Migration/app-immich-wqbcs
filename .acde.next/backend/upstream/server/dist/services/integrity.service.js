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
import { createHash } from 'node:crypto';
import { basename } from 'node:path';
import { Readable, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { JOBS_LIBRARY_PAGINATION_SIZE } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { OnEvent, OnJob } from "../decorators.js";
import { AssetStatus, CacheControl, DatabaseLock, ImmichWorker, IntegrityReport, JobName, JobStatus, QueueName, StorageFolder, SystemMetadataKey, } from "../enum.js";
import { BaseService } from "./base.service.js";
import { ImmichFileResponse } from "../utils/file.js";
import { batched, handlePromiseError } from "../utils/misc.js";
let IntegrityService = class IntegrityService extends BaseService {
    integrityLock = false;
    async onConfigInit({ newConfig: { integrityChecks: { untrackedFiles, missingFiles, checksumFiles }, }, }) {
        this.integrityLock = await this.databaseRepository.tryLock(DatabaseLock.IntegrityCheck);
        if (!this.integrityLock) {
            return;
        }
        this.cronRepository.create({
            name: 'integrityUntrackedFiles',
            expression: untrackedFiles.cronExpression,
            onTick: () => handlePromiseError(this.jobRepository.queue({ name: JobName.IntegrityUntrackedFilesQueueAll, data: {} }), this.logger),
            start: untrackedFiles.enabled,
        });
        this.cronRepository.create({
            name: 'integrityMissingFiles',
            expression: missingFiles.cronExpression,
            onTick: () => handlePromiseError(this.jobRepository.queue({ name: JobName.IntegrityMissingFilesQueueAll, data: {} }), this.logger),
            start: missingFiles.enabled,
        });
        this.cronRepository.create({
            name: 'integrityChecksumFiles',
            expression: checksumFiles.cronExpression,
            onTick: () => handlePromiseError(this.jobRepository.queue({ name: JobName.IntegrityChecksumFiles, data: {} }), this.logger),
            start: checksumFiles.enabled,
        });
    }
    onConfigUpdate({ newConfig: { integrityChecks: { untrackedFiles, missingFiles, checksumFiles }, }, }) {
        if (!this.integrityLock) {
            return;
        }
        this.cronRepository.update({
            name: 'integrityUntrackedFiles',
            expression: untrackedFiles.cronExpression,
            start: untrackedFiles.enabled,
        });
        this.cronRepository.update({
            name: 'integrityMissingFiles',
            expression: missingFiles.cronExpression,
            start: missingFiles.enabled,
        });
        this.cronRepository.update({
            name: 'integrityChecksumFiles',
            expression: checksumFiles.cronExpression,
            start: checksumFiles.enabled,
        });
    }
    getIntegrityReportSummary() {
        return this.integrityRepository.getIntegrityReportSummary();
    }
    getIntegrityReport(dto) {
        return this.integrityRepository.getIntegrityReport({ cursor: dto.cursor, limit: dto.limit ?? 100 }, dto.type);
    }
    getIntegrityReportCsv(type) {
        const items = this.integrityRepository.streamIntegrityReports(type);
        async function* generator() {
            yield 'id,type,assetId,fileAssetId,path\n';
            for await (const item of items) {
                yield `${item.id},${item.type},${item.assetId},${item.fileAssetId},"${item.path.replaceAll('"', '""')}"\n`;
            }
        }
        return Readable.from(generator());
    }
    async getIntegrityReportFile(id) {
        const { path } = await this.integrityRepository.getById(id);
        return new ImmichFileResponse({
            path,
            fileName: basename(path),
            contentType: 'application/octet-stream',
            cacheControl: CacheControl.PrivateWithoutCache,
        });
    }
    async deleteIntegrityReport(userId, id) {
        const { path, assetId, fileAssetId } = await this.integrityRepository.getById(id);
        if (assetId) {
            await this.assetRepository.updateAll([assetId], {
                deletedAt: new Date(),
                status: AssetStatus.Trashed,
            });
            await this.eventRepository.emit('AssetTrashAll', {
                assetIds: [assetId],
                userId,
            });
            await this.integrityRepository.deleteById(id);
        }
        else if (fileAssetId) {
            await this.assetRepository.deleteFiles([{ id: fileAssetId }]);
        }
        else {
            const trackedPaths = await this.integrityRepository.getTrackedPaths([path]);
            if (trackedPaths.length === 0) {
                await this.storageRepository.unlink(path);
            }
            await this.integrityRepository.deleteById(id);
        }
    }
    async queueRefreshAllUntrackedFiles() {
        this.logger.log(`Checking for out of date untracked file reports...`);
        const reports = this.integrityRepository.streamIntegrityReportsWithAssetChecksum(IntegrityReport.UntrackedFile);
        let total = 0;
        for await (const batchReports of batched(reports, JOBS_LIBRARY_PAGINATION_SIZE)) {
            await this.jobRepository.queue({
                name: JobName.IntegrityUntrackedFilesRefresh,
                data: {
                    items: batchReports,
                },
            });
            total += batchReports.length;
            this.logger.log(`Queued report check of ${batchReports.length} report(s) (${total} so far)`);
        }
    }
    async handleUntrackedFilesQueueAll({ refreshOnly } = {}) {
        await this.queueRefreshAllUntrackedFiles();
        if (refreshOnly) {
            this.logger.log('Refresh complete.');
            return JobStatus.Success;
        }
        this.logger.log(`Scanning for untracked files...`);
        const assetPaths = this.storageRepository.walk({
            pathsToCrawl: [StorageFolder.EncodedVideo, StorageFolder.Library, StorageFolder.Upload].map((folder) => StorageCore.getBaseFolder(folder)),
            includeHidden: false,
            take: JOBS_LIBRARY_PAGINATION_SIZE,
        });
        const assetFilePaths = this.storageRepository.walk({
            pathsToCrawl: [StorageCore.getBaseFolder(StorageFolder.Thumbnails)],
            includeHidden: false,
            take: JOBS_LIBRARY_PAGINATION_SIZE,
        });
        async function* paths() {
            for await (const batch of assetPaths) {
                yield ['asset', batch];
            }
            for await (const batch of assetFilePaths) {
                yield ['asset_file', batch];
            }
        }
        let total = 0;
        for await (const [batchType, batchPaths] of paths()) {
            await this.jobRepository.queue({
                name: JobName.IntegrityUntrackedFiles,
                data: {
                    type: batchType,
                    paths: batchPaths,
                },
            });
            const count = batchPaths.length;
            total += count;
            this.logger.log(`Queued untracked check of ${count} file(s) (${total} so far)`);
        }
        return JobStatus.Success;
    }
    async handleUntrackedFiles({ type, paths }) {
        this.logger.log(`Processing batch of ${paths.length} files to check if they are untracked.`);
        const lookupPaths = [...new Set(paths.flatMap((path) => [path, path.normalize('NFC'), path.normalize('NFD')]))];
        const trackedPaths = new Set();
        if (type === 'asset') {
            const assets = await this.integrityRepository.getAssetPathsByPaths(lookupPaths);
            for (const { originalPath, encodedVideoPath } of assets) {
                trackedPaths.add(originalPath.normalize('NFC'));
                if (encodedVideoPath) {
                    trackedPaths.add(encodedVideoPath.normalize('NFC'));
                }
            }
        }
        else {
            const assets = await this.integrityRepository.getAssetFilePathsByPaths(lookupPaths);
            for (const { path } of assets) {
                trackedPaths.add(path.normalize('NFC'));
            }
        }
        const personThumbnailPaths = await this.integrityRepository.getPersonThumbnailPathsByPaths(lookupPaths);
        for (const { thumbnailPath } of personThumbnailPaths) {
            trackedPaths.add(thumbnailPath.normalize('NFC'));
        }
        const untrackedFiles = [...new Set(paths)].filter((path) => !trackedPaths.has(path.normalize('NFC')));
        if (untrackedFiles.length > 0) {
            await this.integrityRepository.create(untrackedFiles.map((path) => ({
                type: IntegrityReport.UntrackedFile,
                path,
            })));
        }
        this.logger.log(`Processed ${paths.length} and found ${untrackedFiles.length} untracked file(s).`);
        return JobStatus.Success;
    }
    async handleUntrackedRefresh({ items }) {
        this.logger.log(`Processing batch of ${items.length} reports to check if they are out of date.`);
        const tracked = items.length > 0 ? await this.integrityRepository.getTrackedPaths(items.map(({ path }) => path)) : [];
        const trackedPaths = new Set(tracked.map(({ path }) => path));
        const results = await Promise.all(items.map(async ({ reportId, path }) => {
            if (trackedPaths.has(path)) {
                return reportId;
            }
            try {
                await this.storageRepository.stat(path);
                return;
            }
            catch {
                return reportId;
            }
        }));
        const reportIds = results.filter(Boolean);
        if (reportIds.length > 0) {
            await this.integrityRepository.deleteByIds(reportIds);
        }
        this.logger.log(`Processed ${items.length} paths and found ${reportIds.length} report(s) out of date.`);
        return JobStatus.Success;
    }
    async queueRefreshAllMissingFiles() {
        this.logger.log(`Checking for out of date missing file reports...`);
        const reports = this.integrityRepository.streamIntegrityReportsWithAssetChecksum(IntegrityReport.MissingFile);
        let total = 0;
        for await (const batchReports of batched(reports, JOBS_LIBRARY_PAGINATION_SIZE)) {
            await this.jobRepository.queue({
                name: JobName.IntegrityMissingFilesRefresh,
                data: {
                    items: batchReports,
                },
            });
            total += batchReports.length;
            this.logger.log(`Queued report check of ${batchReports.length} report(s) (${total} so far)`);
        }
        this.logger.log('Refresh complete.');
    }
    async handleMissingFilesQueueAll({ refreshOnly } = {}) {
        if (refreshOnly) {
            await this.queueRefreshAllMissingFiles();
            return JobStatus.Success;
        }
        this.logger.log(`Scanning for missing files...`);
        const assetPaths = this.integrityRepository.streamAssetPathsForMissingFiles();
        let total = 0;
        for await (const batchPaths of batched(assetPaths, JOBS_LIBRARY_PAGINATION_SIZE)) {
            await this.jobRepository.queue({
                name: JobName.IntegrityMissingFiles,
                data: {
                    items: batchPaths,
                },
            });
            total += batchPaths.length;
            this.logger.log(`Queued missing check of ${batchPaths.length} file(s) (${total} so far)`);
        }
        return JobStatus.Success;
    }
    async handleMissingFiles({ items }) {
        this.logger.log(`Processing batch of ${items.length} files to check if they are missing.`);
        const results = await Promise.all(items.map(async (item) => {
            try {
                await this.storageRepository.stat(item.path);
                return { ...item, exists: true };
            }
            catch {
                return { ...item, exists: false };
            }
        }));
        const outdatedReports = results
            .filter(({ exists, reportId }) => exists && reportId)
            .map(({ reportId }) => reportId);
        if (outdatedReports.length > 0) {
            await this.integrityRepository.deleteByIds(outdatedReports);
        }
        const missingFiles = results.filter(({ exists }) => !exists);
        if (missingFiles.length > 0) {
            await this.integrityRepository.create(missingFiles.map(({ path, assetId, fileAssetId }) => ({
                type: IntegrityReport.MissingFile,
                path,
                assetId,
                fileAssetId,
            })));
        }
        this.logger.log(`Processed ${items.length} and found ${missingFiles.length} missing file(s).`);
        return JobStatus.Success;
    }
    async handleMissingRefresh({ items: paths }) {
        this.logger.log(`Processing batch of ${paths.length} reports to check if they are out of date.`);
        const results = await Promise.all(paths.map(async ({ reportId, path }) => {
            try {
                await this.storageRepository.stat(path);
                return reportId;
            }
            catch {
                return;
            }
        }));
        const reportIds = results.filter(Boolean);
        if (reportIds.length > 0) {
            await this.integrityRepository.deleteByIds(reportIds);
        }
        this.logger.log(`Processed ${paths.length} paths and found ${reportIds.length} report(s) out of date.`);
        return JobStatus.Success;
    }
    async queueRefreshAllChecksumFiles() {
        this.logger.log(`Checking for out of date checksum file reports...`);
        const reports = this.integrityRepository.streamIntegrityReportsWithAssetChecksum(IntegrityReport.ChecksumFail);
        let total = 0;
        for await (const batchReports of batched(reports, JOBS_LIBRARY_PAGINATION_SIZE)) {
            await this.jobRepository.queue({
                name: JobName.IntegrityChecksumFilesRefresh,
                data: {
                    items: batchReports.map(({ path, reportId, checksum }) => ({
                        path,
                        reportId,
                        checksum: checksum?.toString('hex'),
                    })),
                },
            });
            total += batchReports.length;
            this.logger.log(`Queued report check of ${batchReports.length} report(s) (${total} so far)`);
        }
        this.logger.log('Refresh complete.');
    }
    async checkAssetChecksum(originalPath, checksum, assetId, reportId) {
        const hash = createHash('sha1');
        try {
            await pipeline([
                this.storageRepository.createPlainReadStream(originalPath),
                new Writable({
                    write(chunk, _encoding, callback) {
                        hash.update(chunk);
                        callback();
                    },
                }),
            ]);
            if (checksum.equals(hash.digest())) {
                if (reportId) {
                    await this.integrityRepository.deleteById(reportId);
                }
            }
            else {
                throw new Error('File failed checksum');
            }
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                if (reportId) {
                    await this.integrityRepository.deleteById(reportId);
                }
                return;
            }
            this.logger.warn('Failed to process a file: ' + error);
            await this.integrityRepository.create({
                path: originalPath,
                type: IntegrityReport.ChecksumFail,
                assetId,
            });
        }
    }
    async handleChecksumFiles({ refreshOnly } = {}) {
        if (refreshOnly) {
            await this.queueRefreshAllChecksumFiles();
            return JobStatus.Success;
        }
        const { integrityChecks: { checksumFiles: { timeLimit, percentageLimit }, }, } = await this.getConfig({
            withCache: true,
        });
        this.logger.log(`Checking file checksums... (will run for up to ${(timeLimit / (60 * 60 * 1000)).toFixed(2)} hours or until ${(percentageLimit * 100).toFixed(2)}% of assets are processed)`);
        let processed = 0;
        const startedAt = Date.now();
        const { count } = await this.integrityRepository.getAssetCount();
        const checkpoint = await this.systemMetadataRepository.get(SystemMetadataKey.IntegrityChecksumCheckpoint);
        const startMarker = checkpoint?.date ? new Date(checkpoint.date) : undefined;
        const printStats = () => {
            const averageTime = ((Date.now() - startedAt) / processed).toFixed(2);
            const completionProgress = ((processed / count) * 100).toFixed(2);
            this.logger.log(`Processed ${processed} files so far... (avg. ${averageTime} ms/asset, ${completionProgress}% of all assets)`);
        };
        let lastCreatedAt;
        this.logger.log(`Processing assets from ${startMarker?.toISOString() ?? 'beginning'}`);
        const assets = this.integrityRepository.streamAssetChecksums(startMarker);
        for await (const { originalPath, checksum, createdAt, assetId, reportId } of assets) {
            await this.checkAssetChecksum(originalPath, checksum, assetId, reportId);
            processed++;
            if (processed % 100 === 0) {
                printStats();
            }
            if (Date.now() > startedAt + timeLimit || processed > count * percentageLimit) {
                this.logger.log('Reached stop criteria.');
                lastCreatedAt = createdAt;
                break;
            }
        }
        await this.systemMetadataRepository.set(SystemMetadataKey.IntegrityChecksumCheckpoint, {
            date: lastCreatedAt?.toISOString(),
        });
        printStats();
        if (lastCreatedAt) {
            this.logger.log(`Finished checksum job, will continue from ${lastCreatedAt.toISOString()}.`);
        }
        else {
            this.logger.log(`Finished checksum job, covered all assets.`);
        }
        return JobStatus.Success;
    }
    async handleChecksumRefresh({ items: paths }) {
        this.logger.log(`Processing batch of ${paths.length} reports to check if they are out of date.`);
        const results = await Promise.all(paths.map(async ({ reportId, path, checksum }) => {
            if (!checksum) {
                return reportId;
            }
            const hash = createHash('sha1');
            try {
                await pipeline([
                    this.storageRepository.createPlainReadStream(path),
                    new Writable({
                        write(chunk, _encoding, callback) {
                            hash.update(chunk);
                            callback();
                        },
                    }),
                ]);
            }
            catch (error) {
                if (error.code === 'ENOENT') {
                    return reportId;
                }
            }
            if (Buffer.from(checksum, 'hex').equals(hash.digest())) {
                return reportId;
            }
        }));
        const reportIds = results.filter(Boolean);
        if (reportIds.length > 0) {
            await this.integrityRepository.deleteByIds(reportIds);
        }
        this.logger.log(`Processed ${paths.length} paths and found ${reportIds.length} report(s) out of date.`);
        return JobStatus.Success;
    }
    async handleDeleteAllIntegrityReports({ type }) {
        this.logger.log(`Deleting all entries for ${type ?? 'all types of'} integrity report`);
        let properties;
        switch (type) {
            case IntegrityReport.ChecksumFail: {
                properties = ['assetId'];
                break;
            }
            case IntegrityReport.MissingFile: {
                properties = ['assetId', 'fileAssetId'];
                break;
            }
            case IntegrityReport.UntrackedFile: {
                properties = [void 0];
                break;
            }
            default: {
                properties = [void 0, 'assetId', 'fileAssetId'];
                break;
            }
        }
        for (const property of properties) {
            const reports = this.integrityRepository.streamIntegrityReportsByProperty(property, type);
            for await (const batch of batched(reports, JOBS_LIBRARY_PAGINATION_SIZE)) {
                await this.jobRepository.queue({
                    name: JobName.IntegrityDeleteReports,
                    data: {
                        reports: batch,
                    },
                });
                this.logger.log(`Queued ${batch.length} reports to delete.`);
            }
        }
        return JobStatus.Success;
    }
    async handleDeleteIntegrityReports({ reports }) {
        const byAsset = reports.filter((report) => report.assetId);
        const byFileAsset = reports.filter((report) => report.fileAssetId);
        const byPath = reports.filter((report) => !report.assetId && !report.fileAssetId);
        if (byAsset.length > 0) {
            const ids = byAsset.map(({ assetId }) => assetId);
            await this.assetRepository.updateAll(ids, {
                deletedAt: new Date(),
                status: AssetStatus.Trashed,
            });
            await this.eventRepository.emit('AssetTrashAll', {
                assetIds: ids,
                userId: '',
            });
            await this.integrityRepository.deleteByIds(byAsset.map(({ id }) => id));
        }
        if (byFileAsset.length > 0) {
            await this.assetRepository.deleteFiles(byFileAsset.map(({ fileAssetId }) => ({ id: fileAssetId })));
        }
        if (byPath.length > 0) {
            const tracked = await this.integrityRepository.getTrackedPaths(byPath.map(({ path }) => path));
            const trackedPaths = new Set(tracked.map(({ path }) => path));
            await Promise.all(byPath
                .filter(({ path }) => !trackedPaths.has(path))
                .map(({ path }) => this.storageRepository.unlink(path).catch(() => void 0)));
            await this.integrityRepository.deleteByIds(byPath.map(({ id }) => id));
        }
        this.logger.log(`Deleted ${reports.length} reports.`);
        return JobStatus.Success;
    }
};
__decorate([
    OnEvent({ name: 'ConfigInit', workers: [ImmichWorker.Microservices] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], IntegrityService.prototype, "onConfigUpdate", null);
__decorate([
    OnJob({ name: JobName.IntegrityUntrackedFilesQueueAll, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleUntrackedFilesQueueAll", null);
__decorate([
    OnJob({ name: JobName.IntegrityUntrackedFiles, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleUntrackedFiles", null);
__decorate([
    OnJob({ name: JobName.IntegrityUntrackedFilesRefresh, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleUntrackedRefresh", null);
__decorate([
    OnJob({ name: JobName.IntegrityMissingFilesQueueAll, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleMissingFilesQueueAll", null);
__decorate([
    OnJob({ name: JobName.IntegrityMissingFiles, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleMissingFiles", null);
__decorate([
    OnJob({ name: JobName.IntegrityMissingFilesRefresh, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleMissingRefresh", null);
__decorate([
    OnJob({ name: JobName.IntegrityChecksumFiles, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleChecksumFiles", null);
__decorate([
    OnJob({ name: JobName.IntegrityChecksumFilesRefresh, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleChecksumRefresh", null);
__decorate([
    OnJob({ name: JobName.IntegrityDeleteReportType, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleDeleteAllIntegrityReports", null);
__decorate([
    OnJob({ name: JobName.IntegrityDeleteReports, queue: QueueName.IntegrityCheck }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IntegrityService.prototype, "handleDeleteIntegrityReports", null);
IntegrityService = __decorate([
    Injectable()
], IntegrityService);
export { IntegrityService };
//# sourceMappingURL=integrity.service.js.map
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
import { join } from 'node:path';
import { ErrorMessages } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { OnEvent, OnJob } from "../decorators.js";
import { BootstrapEventPriority, DatabaseLock, JobName, JobStatus, QueueName, StorageFolder, SystemMetadataKey, } from "../enum.js";
import { BaseService } from "./base.service.js";
import { ImmichStartupError } from "../utils/misc.js";
import { detectMediaLocation } from "../utils/storage.js";
const docsMessage = `Please see https://docs.immich.app/administration/system-integrity#folder-checks for more information.`;
let StorageService = class StorageService extends BaseService {
    detectMediaLocation() {
        const envData = this.configRepository.getEnv();
        return detectMediaLocation(envData.storage.mediaLocation, (path) => this.storageRepository.existsSync(path));
    }
    async onBootstrap() {
        StorageCore.setMediaLocation(this.detectMediaLocation());
        await this.databaseRepository.withLock(DatabaseLock.SystemFileMounts, async () => {
            const flags = (await this.systemMetadataRepository.get(SystemMetadataKey.SystemFlags)) ||
                { mountChecks: {} };
            if (!flags.mountChecks) {
                flags.mountChecks = {};
            }
            let isUpdated = false;
            this.logger.log(`Verifying system mount folder checks, current state: ${JSON.stringify(flags)}`);
            try {
                for (const folder of Object.values(StorageFolder)) {
                    if (!flags.mountChecks[folder]) {
                        this.logger.log(`Writing initial mount file for the ${folder} folder`);
                        await this.createMountFile(folder);
                    }
                    await this.verifyReadAccess(folder);
                    await this.verifyWriteAccess(folder);
                    if (flags.mountChecks[folder]) {
                        continue;
                    }
                    flags.mountChecks[folder] = true;
                    isUpdated = true;
                }
                if (isUpdated) {
                    await this.systemMetadataRepository.set(SystemMetadataKey.SystemFlags, flags);
                    this.logger.log('Successfully enabled system mount folders checks');
                }
                this.logger.log('Successfully verified system mount folder checks');
            }
            catch (error) {
                const envData = this.configRepository.getEnv();
                if (envData.storage.ignoreMountCheckErrors) {
                    this.logger.error(error);
                    this.logger.warn('Ignoring mount folder errors');
                }
                else {
                    throw error;
                }
            }
        });
        await this.databaseRepository.withLock(DatabaseLock.MediaLocation, async () => {
            const current = StorageCore.getMediaLocation();
            const samples = await this.assetRepository.getFileSamples();
            const savedValue = await this.systemMetadataRepository.get(SystemMetadataKey.MediaLocation);
            if (samples.length > 0) {
                const path = samples[0].path;
                let previous = savedValue?.location || '';
                if (!previous && this.configRepository.getEnv().storage.mediaLocation) {
                    previous = current;
                }
                if (!previous) {
                    previous = path.startsWith('upload/') ? 'upload' : '/usr/src/app/upload';
                }
                if (previous !== current) {
                    this.logger.log(`Media location changed (from=${previous}, to=${current})`);
                    if (!path.startsWith(previous)) {
                        throw new Error(ErrorMessages.InconsistentMediaLocation);
                    }
                    this.logger.warn(`Detected a change to media location, performing an automatic migration of file paths from ${previous} to ${current}, this may take awhile`);
                    await this.databaseRepository.migrateFilePaths(previous, current);
                }
            }
            if (savedValue?.location !== current) {
                await this.systemMetadataRepository.set(SystemMetadataKey.MediaLocation, { location: current });
            }
        });
    }
    async handleDeleteFiles(job) {
        const { files } = job;
        for (const file of files) {
            if (!file) {
                continue;
            }
            try {
                await this.storageRepository.unlink(file);
            }
            catch (error) {
                this.logger.warn('Unable to remove file from disk', error);
            }
        }
        return JobStatus.Success;
    }
    async verifyReadAccess(folder) {
        const { internalPath, externalPath } = this.getMountFilePaths(folder);
        try {
            await this.storageRepository.readFile(internalPath);
        }
        catch (error) {
            this.logger.error(`Failed to read (${internalPath}): ${error}`);
            throw new ImmichStartupError(`Failed to read: "${externalPath} (${internalPath}) - ${docsMessage}"`);
        }
    }
    async createMountFile(folder) {
        const { folderPath, internalPath, externalPath } = this.getMountFilePaths(folder);
        try {
            this.storageRepository.mkdirSync(folderPath);
            await this.storageRepository.createFile(internalPath, Buffer.from(Date.now().toString()));
        }
        catch (error) {
            if (error.code === 'EEXIST') {
                this.logger.warn('Found existing mount file, skipping creation');
                return;
            }
            this.logger.error(`Failed to create ${internalPath}: ${error}`);
            throw new ImmichStartupError(`Failed to create "${externalPath} - ${docsMessage}"`);
        }
    }
    async verifyWriteAccess(folder) {
        const { internalPath, externalPath } = this.getMountFilePaths(folder);
        try {
            await this.storageRepository.overwriteFile(internalPath, Buffer.from(Date.now().toString()));
        }
        catch (error) {
            this.logger.error(`Failed to write ${internalPath}: ${error}`);
            throw new ImmichStartupError(`Failed to write "${externalPath} - ${docsMessage}"`);
        }
    }
    getMountFilePaths(folder) {
        const folderPath = StorageCore.getBaseFolder(folder);
        const internalPath = join(folderPath, '.immich');
        const externalPath = `<UPLOAD_LOCATION>/${folder}/.immich`;
        return { folderPath, internalPath, externalPath };
    }
};
__decorate([
    OnEvent({ name: 'AppBootstrap', priority: BootstrapEventPriority.StorageService }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StorageService.prototype, "onBootstrap", null);
__decorate([
    OnJob({ name: JobName.FileDelete, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StorageService.prototype, "handleDeleteFiles", null);
StorageService = __decorate([
    Injectable()
], StorageService);
export { StorageService };
//# sourceMappingURL=storage.service.js.map
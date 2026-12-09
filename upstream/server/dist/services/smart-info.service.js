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
import { OnEvent, OnJob } from "../decorators.js";
import { AssetVisibility, DatabaseLock, ImmichWorker, JobName, JobStatus, QueueName } from "../enum.js";
import { BaseService } from "./base.service.js";
import { batched, getCLIPModelInfo, isSmartSearchEnabled } from "../utils/misc.js";
let SmartInfoService = class SmartInfoService extends BaseService {
    async onConfigInit({ newConfig }) {
        await this.init(newConfig);
    }
    async onConfigUpdate({ oldConfig, newConfig }) {
        await this.init(newConfig, oldConfig);
    }
    onConfigValidate({ newConfig }) {
        try {
            getCLIPModelInfo(newConfig.machineLearning.clip.modelName);
        }
        catch {
            throw new Error(`Unknown CLIP model: ${newConfig.machineLearning.clip.modelName}. Please check the model name for typos and confirm this is a supported model.`);
        }
    }
    async init(newConfig, oldConfig) {
        if (!isSmartSearchEnabled(newConfig.machineLearning)) {
            return;
        }
        await this.databaseRepository.withLock(DatabaseLock.CLIPDimSize, async () => {
            const { dimSize } = getCLIPModelInfo(newConfig.machineLearning.clip.modelName);
            const dbDimSize = await this.databaseRepository.getDimensionSize('smart_search');
            this.logger.verbose(`Current database CLIP dimension size is ${dbDimSize}`);
            const modelChange = oldConfig && oldConfig.machineLearning.clip.modelName !== newConfig.machineLearning.clip.modelName;
            const isDimSizeChange = dbDimSize !== dimSize;
            if (!modelChange && !isDimSizeChange) {
                return;
            }
            if (isDimSizeChange) {
                this.logger.log(`Dimension size of model ${newConfig.machineLearning.clip.modelName} is ${dimSize}, but database expects ${dbDimSize}.`);
                this.logger.log(`Updating database CLIP dimension size to ${dimSize}.`);
                await this.databaseRepository.setDimensionSize(dimSize);
                this.logger.log(`Successfully updated database CLIP dimension size from ${dbDimSize} to ${dimSize}.`);
            }
            else {
                await this.databaseRepository.deleteAllSearchEmbeddings();
            }
        });
    }
    async handleQueueEncodeClip({ force }) {
        const { machineLearning } = await this.getConfig({ withCache: false });
        if (!isSmartSearchEnabled(machineLearning)) {
            return JobStatus.Skipped;
        }
        if (force) {
            const { dimSize } = getCLIPModelInfo(machineLearning.clip.modelName);
            await this.databaseRepository.setDimensionSize(dimSize);
        }
        for await (const assets of batched(this.assetJobRepository.streamForEncodeClip(force))) {
            await this.jobRepository.queueAll(assets.map((asset) => ({ name: JobName.SmartSearch, data: { id: asset.id } })));
        }
        return JobStatus.Success;
    }
    async handleEncodeClip({ id }) {
        const { machineLearning } = await this.getConfig({ withCache: true });
        if (!isSmartSearchEnabled(machineLearning)) {
            return JobStatus.Skipped;
        }
        const asset = await this.assetJobRepository.getForClipEncoding(id);
        const previewFile = asset?.files.find((file) => file.isEdited) ?? asset?.files[0];
        if (!asset || !previewFile) {
            return JobStatus.Failed;
        }
        if (asset.visibility === AssetVisibility.Hidden) {
            return JobStatus.Skipped;
        }
        const embedding = await this.machineLearningRepository.encodeImage(previewFile.path, machineLearning.clip);
        if (this.databaseRepository.isBusy(DatabaseLock.CLIPDimSize)) {
            this.logger.verbose(`Waiting for CLIP dimension size to be updated`);
            await this.databaseRepository.wait(DatabaseLock.CLIPDimSize);
        }
        const newConfig = await this.getConfig({ withCache: true });
        if (machineLearning.clip.modelName !== newConfig.machineLearning.clip.modelName) {
            return JobStatus.Skipped;
        }
        await this.searchRepository.upsert(asset.id, embedding);
        return JobStatus.Success;
    }
};
__decorate([
    OnEvent({ name: 'ConfigInit', workers: [ImmichWorker.Microservices] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SmartInfoService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', workers: [ImmichWorker.Microservices], server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SmartInfoService.prototype, "onConfigUpdate", null);
__decorate([
    OnEvent({ name: 'ConfigValidate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SmartInfoService.prototype, "onConfigValidate", null);
__decorate([
    OnJob({ name: JobName.SmartSearchQueueAll, queue: QueueName.SmartSearch }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SmartInfoService.prototype, "handleQueueEncodeClip", null);
__decorate([
    OnJob({ name: JobName.SmartSearch, queue: QueueName.SmartSearch }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SmartInfoService.prototype, "handleEncodeClip", null);
SmartInfoService = __decorate([
    Injectable()
], SmartInfoService);
export { SmartInfoService };
//# sourceMappingURL=smart-info.service.js.map
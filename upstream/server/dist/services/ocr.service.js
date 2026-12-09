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
import { AssetVisibility, JobName, JobStatus, QueueName } from "../enum.js";
import { BaseService } from "./base.service.js";
import { tokenizeForSearch } from "../utils/database.js";
import { batched, isOcrEnabled } from "../utils/misc.js";
let OcrService = class OcrService extends BaseService {
    async handleQueueOcr({ force }) {
        const { machineLearning } = await this.getConfig({ withCache: false });
        if (!isOcrEnabled(machineLearning)) {
            return JobStatus.Skipped;
        }
        if (force) {
            await this.ocrRepository.deleteAll();
        }
        for await (const assets of batched(this.assetJobRepository.streamForOcrJob(force))) {
            await this.jobRepository.queueAll(assets.map((asset) => ({ name: JobName.Ocr, data: { id: asset.id } })));
        }
        return JobStatus.Success;
    }
    async handleOcr({ id }) {
        const { machineLearning } = await this.getConfig({ withCache: true });
        if (!isOcrEnabled(machineLearning)) {
            return JobStatus.Skipped;
        }
        const asset = await this.assetJobRepository.getForOcr(id);
        if (!asset || !asset.previewFile) {
            return JobStatus.Failed;
        }
        if (asset.visibility === AssetVisibility.Hidden) {
            return JobStatus.Skipped;
        }
        const ocrResults = await this.machineLearningRepository.ocr(asset.previewFile, machineLearning.ocr);
        const { ocrDataList, searchText } = this.parseOcrResults(id, ocrResults);
        await this.ocrRepository.upsert(id, ocrDataList, searchText);
        await this.assetRepository.upsertJobStatus({ assetId: id, ocrAt: new Date() });
        await this.eventRepository.emit('AssetOcrExtracted', {
            userId: asset.ownerId,
            assetId: id,
        });
        this.logger.debug(`Processed ${ocrResults.text.length} OCR result(s) for ${id}`);
        return JobStatus.Success;
    }
    parseOcrResults(id, { box, boxScore, text, textScore }) {
        const ocrDataList = [];
        const searchTokens = [];
        for (let i = 0; i < text.length; i++) {
            const rawText = text[i];
            const boxOffset = i * 8;
            ocrDataList.push({
                assetId: id,
                x1: box[boxOffset],
                y1: box[boxOffset + 1],
                x2: box[boxOffset + 2],
                y2: box[boxOffset + 3],
                x3: box[boxOffset + 4],
                y3: box[boxOffset + 5],
                x4: box[boxOffset + 6],
                y4: box[boxOffset + 7],
                boxScore: boxScore[i],
                textScore: textScore[i],
                text: rawText,
            });
            searchTokens.push(...tokenizeForSearch(rawText));
        }
        return { ocrDataList, searchText: searchTokens.join(' ') };
    }
};
__decorate([
    OnJob({ name: JobName.OcrQueueAll, queue: QueueName.Ocr }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OcrService.prototype, "handleQueueOcr", null);
__decorate([
    OnJob({ name: JobName.Ocr, queue: QueueName.Ocr }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OcrService.prototype, "handleOcr", null);
OcrService = __decorate([
    Injectable()
], OcrService);
export { OcrService };
//# sourceMappingURL=ocr.service.js.map
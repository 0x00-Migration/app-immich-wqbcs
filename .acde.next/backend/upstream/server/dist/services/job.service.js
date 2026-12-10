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
import { OnEvent } from "../decorators.js";
import { mapAsset } from "../dtos/asset-response.dto.js";
import { AssetType, AssetVisibility, IntegrityReport, JobName, JobStatus, ManualJobName } from "../enum.js";
import { BaseService } from "./base.service.js";
import { hexOrBufferToBase64 } from "../utils/bytes.js";
const asJobItem = (dto) => {
    switch (dto.name) {
        case ManualJobName.TagCleanup: {
            return { name: JobName.TagCleanup };
        }
        case ManualJobName.PersonCleanup: {
            return { name: JobName.PersonCleanup };
        }
        case ManualJobName.UserCleanup: {
            return { name: JobName.UserDeleteCheck };
        }
        case ManualJobName.MemoryCleanup: {
            return { name: JobName.MemoryCleanup };
        }
        case ManualJobName.MemoryCreate: {
            return { name: JobName.MemoryGenerate };
        }
        case ManualJobName.BackupDatabase: {
            return { name: JobName.DatabaseBackup };
        }
        case ManualJobName.IntegrityMissingFiles: {
            return { name: JobName.IntegrityMissingFilesQueueAll };
        }
        case ManualJobName.IntegrityUntrackedFiles: {
            return { name: JobName.IntegrityUntrackedFilesQueueAll };
        }
        case ManualJobName.IntegrityChecksumFiles: {
            return { name: JobName.IntegrityChecksumFiles };
        }
        case ManualJobName.IntegrityMissingFilesRefresh: {
            return { name: JobName.IntegrityMissingFilesQueueAll, data: { refreshOnly: true } };
        }
        case ManualJobName.IntegrityUntrackedFilesRefresh: {
            return { name: JobName.IntegrityUntrackedFilesQueueAll, data: { refreshOnly: true } };
        }
        case ManualJobName.IntegrityChecksumFilesRefresh: {
            return { name: JobName.IntegrityChecksumFiles, data: { refreshOnly: true } };
        }
        case ManualJobName.IntegrityMissingFilesDeleteAll: {
            return { name: JobName.IntegrityDeleteReportType, data: { type: IntegrityReport.MissingFile } };
        }
        case ManualJobName.IntegrityUntrackedFilesDeleteAll: {
            return { name: JobName.IntegrityDeleteReportType, data: { type: IntegrityReport.UntrackedFile } };
        }
        case ManualJobName.IntegrityChecksumFilesDeleteAll: {
            return { name: JobName.IntegrityDeleteReportType, data: { type: IntegrityReport.ChecksumFail } };
        }
        default: {
            throw new BadRequestException('Invalid job name');
        }
    }
};
let JobService = class JobService extends BaseService {
    async create(dto) {
        await this.jobRepository.queue(asJobItem(dto));
    }
    async onJobRun(...[queueName, job]) {
        try {
            await this.eventRepository.emit('JobStart', queueName, job);
            const response = await this.jobRepository.run(job);
            await this.eventRepository.emit('JobSuccess', { job, response });
            if (response && typeof response === 'string' && [JobStatus.Success, JobStatus.Skipped].includes(response)) {
                await this.onDone(job);
            }
        }
        catch (error) {
            await this.eventRepository.emit('JobError', { job, error });
        }
        finally {
            await this.eventRepository.emit('JobComplete', queueName, job);
        }
    }
    async onDone(item) {
        switch (item.name) {
            case JobName.SidecarCheck: {
                await this.jobRepository.queue({ name: JobName.AssetExtractMetadata, data: item.data });
                break;
            }
            case JobName.SidecarWrite: {
                await this.jobRepository.queue({
                    name: JobName.AssetExtractMetadata,
                    data: { id: item.data.id, source: 'sidecar-write' },
                });
                break;
            }
            case JobName.StorageTemplateMigrationSingle: {
                if (item.data.source === 'upload' || item.data.source === 'copy') {
                    await this.jobRepository.queue({ name: JobName.AssetGenerateThumbnails, data: item.data });
                }
                break;
            }
            case JobName.PersonGenerateThumbnail: {
                const { ownerId, personGroupId } = item.data;
                this.websocketRepository.clientSend('on_person_thumbnail', ownerId, personGroupId);
                break;
            }
            case JobName.AssetEditThumbnailGeneration: {
                const asset = await this.assetRepository.getById(item.data.id);
                const edits = await this.assetEditRepository.getWithSyncInfo(item.data.id);
                if (asset) {
                    this.websocketRepository.clientSend('AssetEditReadyV2', asset.ownerId, {
                        asset: {
                            id: asset.id,
                            ownerId: asset.ownerId,
                            originalFileName: asset.originalFileName,
                            thumbhash: asset.thumbhash ? hexOrBufferToBase64(asset.thumbhash) : null,
                            checksum: hexOrBufferToBase64(asset.checksum),
                            fileCreatedAt: asset.fileCreatedAt,
                            fileModifiedAt: asset.fileModifiedAt,
                            createdAt: asset.createdAt,
                            localDateTime: asset.localDateTime,
                            duration: asset.duration,
                            type: asset.type,
                            deletedAt: asset.deletedAt,
                            isFavorite: asset.isFavorite,
                            visibility: asset.visibility,
                            livePhotoVideoId: asset.livePhotoVideoId,
                            stackId: asset.stackId,
                            libraryId: asset.libraryId,
                            width: asset.width,
                            height: asset.height,
                            isEdited: asset.isEdited,
                        },
                        edit: edits,
                    });
                }
                break;
            }
            case JobName.AssetGenerateThumbnails: {
                if (!item.data.notify && item.data.source !== 'upload') {
                    break;
                }
                const [asset] = await this.assetRepository.getByIdsWithAllRelationsButStacks([item.data.id]);
                if (!asset) {
                    this.logger.warn(`Could not find asset ${item.data.id} after generating thumbnails`);
                    break;
                }
                const jobs = [
                    { name: JobName.SmartSearch, data: item.data },
                    { name: JobName.AssetDetectFaces, data: item.data },
                    { name: JobName.Ocr, data: item.data },
                ];
                if (asset.type === AssetType.Video) {
                    jobs.push({ name: JobName.AssetEncodeVideo, data: item.data });
                }
                await this.jobRepository.queueAll(jobs);
                if (asset.visibility === AssetVisibility.Timeline || asset.visibility === AssetVisibility.Archive) {
                    this.websocketRepository.clientSend('on_upload_success', asset.ownerId, mapAsset(asset));
                    if (asset.exifInfo) {
                        const exif = asset.exifInfo;
                        this.websocketRepository.clientSend('AssetUploadReadyV2', asset.ownerId, {
                            asset: {
                                id: asset.id,
                                ownerId: asset.ownerId,
                                originalFileName: asset.originalFileName,
                                thumbhash: asset.thumbhash ? hexOrBufferToBase64(asset.thumbhash) : null,
                                checksum: hexOrBufferToBase64(asset.checksum),
                                fileCreatedAt: asset.fileCreatedAt,
                                fileModifiedAt: asset.fileModifiedAt,
                                createdAt: asset.createdAt,
                                localDateTime: asset.localDateTime,
                                duration: asset.duration,
                                type: asset.type,
                                deletedAt: asset.deletedAt,
                                isFavorite: asset.isFavorite,
                                visibility: asset.visibility,
                                livePhotoVideoId: asset.livePhotoVideoId,
                                stackId: asset.stackId,
                                libraryId: asset.libraryId,
                                width: asset.width,
                                height: asset.height,
                                isEdited: asset.isEdited,
                            },
                            exif: {
                                assetId: exif.assetId,
                                description: exif.description,
                                exifImageWidth: exif.exifImageWidth,
                                exifImageHeight: exif.exifImageHeight,
                                fileSizeInByte: exif.fileSizeInByte,
                                orientation: exif.orientation,
                                dateTimeOriginal: exif.dateTimeOriginal ? new Date(exif.dateTimeOriginal) : null,
                                modifyDate: exif.modifyDate ? new Date(exif.modifyDate) : null,
                                timeZone: exif.timeZone,
                                latitude: exif.latitude,
                                longitude: exif.longitude,
                                projectionType: exif.projectionType,
                                city: exif.city,
                                state: exif.state,
                                country: exif.country,
                                make: exif.make,
                                model: exif.model,
                                lensModel: exif.lensModel,
                                fNumber: exif.fNumber,
                                focalLength: exif.focalLength,
                                iso: exif.iso,
                                exposureTime: exif.exposureTime,
                                profileDescription: exif.profileDescription,
                                rating: exif.rating,
                                fps: exif.fps,
                            },
                        });
                    }
                }
                break;
            }
            case JobName.SmartSearch: {
                if (item.data.source === 'upload') {
                    await this.jobRepository.queue({ name: JobName.AssetDetectDuplicates, data: item.data });
                }
                break;
            }
        }
    }
};
__decorate([
    OnEvent({ name: 'JobRun' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], JobService.prototype, "onJobRun", null);
JobService = __decorate([
    Injectable()
], JobService);
export { JobService };
//# sourceMappingURL=job.service.js.map
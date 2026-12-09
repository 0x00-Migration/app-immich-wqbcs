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
import { mapQueueLegacy, mapQueuesLegacy, } from "../dtos/queue-legacy.dto.js";
import { BootstrapEventPriority, CronJob, DatabaseLock, ImmichWorker, JobName, QueueCleanType, QueueCommand, QueueName, } from "../enum.js";
import { BaseService } from "./base.service.js";
import { handlePromiseError } from "../utils/misc.js";
const asNightlyTasksCron = (config) => {
    const [hours, minutes] = config.nightlyTasks.startTime.split(':').map(Number);
    return `${minutes} ${hours} * * *`;
};
let QueueService = class QueueService extends BaseService {
    services = [];
    nightlyJobsLock = false;
    async onConfigInit({ newConfig: config }) {
        if (this.worker === ImmichWorker.Microservices) {
            this.updateConcurrency(config);
            return;
        }
        this.nightlyJobsLock = await this.databaseRepository.tryLock(DatabaseLock.NightlyJobs);
        if (!this.nightlyJobsLock) {
            return;
        }
        const cronExpression = asNightlyTasksCron(config);
        this.logger.debug(`Scheduling nightly jobs for ${cronExpression}`);
        this.cronRepository.create({
            name: CronJob.NightlyJobs,
            expression: cronExpression,
            start: true,
            onTick: () => handlePromiseError(this.handleNightlyJobs(), this.logger),
        });
    }
    onConfigUpdate({ newConfig: config }) {
        if (this.worker === ImmichWorker.Microservices) {
            this.updateConcurrency(config);
            return;
        }
        if (!this.nightlyJobsLock) {
            return;
        }
        const cronExpression = asNightlyTasksCron(config);
        this.logger.debug(`Scheduling nightly jobs for ${cronExpression}`);
        this.cronRepository.update({ name: CronJob.NightlyJobs, expression: cronExpression, start: true });
    }
    onBootstrap() {
        this.jobRepository.setup(this.services);
        if (this.worker === ImmichWorker.Microservices) {
            this.jobRepository.startWorkers();
        }
        else if (this.worker === ImmichWorker.Api) {
            this.jobRepository.watchWorkers();
        }
    }
    onShutdown() {
        this.jobRepository.teardown();
    }
    updateConcurrency(config) {
        this.logger.debug(`Updating queue concurrency settings`);
        for (const queueName of Object.values(QueueName)) {
            const concurrency = this.isConcurrentQueue(queueName) ? config.job[queueName].concurrency : 1;
            this.logger.debug(`Setting ${queueName} concurrency to ${concurrency}`);
            this.jobRepository.setConcurrency(queueName, concurrency);
        }
    }
    setServices(services) {
        this.services = services;
    }
    async runCommandLegacy(name, dto) {
        this.logger.debug(`Handling command: queue=${name},command=${dto.command},force=${dto.force}`);
        switch (dto.command) {
            case QueueCommand.Start: {
                await this.start(name, dto);
                break;
            }
            case QueueCommand.Pause: {
                await this.jobRepository.pause(name);
                break;
            }
            case QueueCommand.Resume: {
                await this.jobRepository.resume(name);
                break;
            }
            case QueueCommand.Empty: {
                await this.jobRepository.empty(name);
                break;
            }
            case QueueCommand.ClearFailed: {
                const failedJobs = await this.jobRepository.clear(name, QueueCleanType.Failed);
                this.logger.debug(`Cleared failed jobs: ${failedJobs}`);
                break;
            }
        }
        const response = await this.getByName(name);
        return mapQueueLegacy(response);
    }
    async getAll(_auth) {
        return Promise.all(Object.values(QueueName).map((name) => this.getByName(name)));
    }
    async getAllLegacy(auth) {
        const responses = await this.getAll(auth);
        return mapQueuesLegacy(responses);
    }
    get(auth, name) {
        return this.getByName(name);
    }
    async update(auth, name, dto) {
        if (dto.isPaused === true) {
            if (name === QueueName.BackgroundTask) {
                throw new BadRequestException(`The BackgroundTask queue cannot be paused`);
            }
            await this.jobRepository.pause(name);
        }
        else if (dto.isPaused === false) {
            await this.jobRepository.resume(name);
        }
        return this.getByName(name);
    }
    searchJobs(auth, name, dto) {
        return this.jobRepository.searchJobs(name, dto);
    }
    async emptyQueue(auth, name, dto) {
        await this.jobRepository.empty(name);
        if (dto.failed) {
            await this.jobRepository.clear(name, QueueCleanType.Failed);
        }
    }
    async getByName(name) {
        const [statistics, isPaused] = await Promise.all([
            this.jobRepository.getJobCounts(name),
            this.jobRepository.isPaused(name),
        ]);
        return { name, isPaused, statistics: { ...statistics, paused: 0 } };
    }
    async start(name, { force }) {
        const isActive = await this.jobRepository.isActive(name);
        if (isActive) {
            throw new BadRequestException(`Job is already running`);
        }
        await this.eventRepository.emit('QueueStart', { name });
        switch (name) {
            case QueueName.VideoConversion: {
                return this.jobRepository.queue({ name: JobName.AssetEncodeVideoQueueAll, data: { force } });
            }
            case QueueName.StorageTemplateMigration: {
                return this.jobRepository.queue({ name: JobName.StorageTemplateMigration });
            }
            case QueueName.Migration: {
                return this.jobRepository.queue({ name: JobName.FileMigrationQueueAll });
            }
            case QueueName.SmartSearch: {
                return this.jobRepository.queue({ name: JobName.SmartSearchQueueAll, data: { force } });
            }
            case QueueName.DuplicateDetection: {
                return this.jobRepository.queue({ name: JobName.AssetDetectDuplicatesQueueAll, data: { force } });
            }
            case QueueName.MetadataExtraction: {
                return this.jobRepository.queue({ name: JobName.AssetExtractMetadataQueueAll, data: { force } });
            }
            case QueueName.Sidecar: {
                return this.jobRepository.queue({ name: JobName.SidecarQueueAll, data: { force } });
            }
            case QueueName.ThumbnailGeneration: {
                return this.jobRepository.queue({ name: JobName.AssetGenerateThumbnailsQueueAll, data: { force } });
            }
            case QueueName.FaceDetection: {
                return this.jobRepository.queue({ name: JobName.AssetDetectFacesQueueAll, data: { force } });
            }
            case QueueName.FacialRecognition: {
                return this.jobRepository.queue({ name: JobName.FacialRecognitionQueueAll, data: { force } });
            }
            case QueueName.Library: {
                return this.jobRepository.queue({ name: JobName.LibraryScanQueueAll, data: { force } });
            }
            case QueueName.BackupDatabase: {
                return this.jobRepository.queue({ name: JobName.DatabaseBackup, data: { force } });
            }
            case QueueName.Ocr: {
                return this.jobRepository.queue({ name: JobName.OcrQueueAll, data: { force } });
            }
            default: {
                throw new BadRequestException(`Invalid job name: ${name}`);
            }
        }
    }
    isConcurrentQueue(name) {
        return ![
            QueueName.FacialRecognition,
            QueueName.StorageTemplateMigration,
            QueueName.DuplicateDetection,
            QueueName.BackupDatabase,
        ].includes(name);
    }
    async handleNightlyJobs() {
        const config = await this.getConfig({ withCache: false });
        const jobs = [];
        if (config.nightlyTasks.databaseCleanup) {
            jobs.push({ name: JobName.AssetDeleteCheck }, { name: JobName.UserDeleteCheck }, { name: JobName.PersonCleanup }, { name: JobName.MemoryCleanup }, { name: JobName.SessionCleanup }, { name: JobName.AuthChallengeCleanup }, { name: JobName.HlsSessionCleanup }, { name: JobName.AuditTableCleanup });
        }
        if (config.nightlyTasks.generateMemories) {
            jobs.push({ name: JobName.MemoryGenerate });
        }
        if (config.nightlyTasks.syncQuotaUsage) {
            jobs.push({ name: JobName.UserSyncUsage });
        }
        if (config.nightlyTasks.missingThumbnails) {
            jobs.push({ name: JobName.AssetGenerateThumbnailsQueueAll, data: { force: false } });
        }
        if (config.nightlyTasks.clusterNewFaces) {
            jobs.push({ name: JobName.FacialRecognitionQueueAll, data: { force: false, nightly: true } });
        }
        await this.jobRepository.queueAll(jobs);
    }
};
__decorate([
    OnEvent({ name: 'ConfigInit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], QueueService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], QueueService.prototype, "onConfigUpdate", null);
__decorate([
    OnEvent({ name: 'AppBootstrap', priority: BootstrapEventPriority.JobService }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QueueService.prototype, "onBootstrap", null);
__decorate([
    OnEvent({ name: 'AppShutdown' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QueueService.prototype, "onShutdown", null);
QueueService = __decorate([
    Injectable()
], QueueService);
export { QueueService };
//# sourceMappingURL=queue.service.js.map
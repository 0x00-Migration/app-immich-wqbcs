var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var JobRepository_1;
import { getQueueToken } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { ModuleRef, Reflector } from '@nestjs/core';
import { Worker } from 'bullmq';
import { setTimeout } from 'node:timers/promises';
import { ImmichWorker, JobName, JobStatus, MetadataKey, QueueJobStatus, QueueName } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { EventRepository } from "./event.repository.js";
import { LoggingRepository } from "./logging.repository.js";
import { ImmichStartupError, getKeyByValue, getMethodNames } from "../utils/misc.js";
const WORKER_WATCH_INTERVAL_MS = 30_000;
let JobRepository = JobRepository_1 = class JobRepository {
    moduleRef;
    configRepository;
    eventRepository;
    logger;
    workers = {};
    handlers = {};
    workerWatcher;
    microservicesPresent = true;
    constructor(moduleRef, configRepository, eventRepository, logger) {
        this.moduleRef = moduleRef;
        this.configRepository = configRepository;
        this.eventRepository = eventRepository;
        this.logger = logger;
        this.logger.setContext(JobRepository_1.name);
    }
    setup(services) {
        const reflector = this.moduleRef.get(Reflector, { strict: false });
        for (const Service of services) {
            const instance = this.moduleRef.get(Service);
            for (const methodName of getMethodNames(instance)) {
                const handler = instance[methodName];
                const config = reflector.get(MetadataKey.JobConfig, handler);
                if (!config) {
                    continue;
                }
                const { name: jobName, queue: queueName } = config;
                const label = `${Service.name}.${handler.name}`;
                if (Object.hasOwn(this.handlers, jobName)) {
                    const jobKey = getKeyByValue(JobName, jobName);
                    const errorMessage = `Failed to add job handler for ${label}`;
                    this.logger.error(`${errorMessage}. JobName.${jobKey} is already handled by ${this.handlers[jobName].label}.`);
                    throw new ImmichStartupError(errorMessage);
                }
                this.handlers[jobName] = {
                    label,
                    jobName,
                    queueName,
                    handler: handler.bind(instance),
                };
                this.logger.verbose(`Added job handler: ${jobName} => ${label}`);
            }
        }
        for (const [jobKey, jobName] of Object.entries(JobName)) {
            const item = this.handlers[jobName];
            if (!item) {
                const errorMessage = `Failed to find job handler for Job.${jobKey} ("${jobName}")`;
                this.logger.error(`${errorMessage}. Make sure to add the @OnJob({ name: JobName.${jobKey}, queue: QueueName.XYZ }) decorator for the new job.`);
                throw new ImmichStartupError(errorMessage);
            }
        }
    }
    startWorkers() {
        const { bull } = this.configRepository.getEnv();
        for (const queueName of Object.values(QueueName)) {
            this.logger.debug(`Starting worker for queue: ${queueName}`);
            this.workers[queueName] = new Worker(queueName, (job) => this.eventRepository.emit('JobRun', queueName, job), { ...bull.config, concurrency: 1, name: ImmichWorker.Microservices });
        }
    }
    watchWorkers() {
        this.workerWatcher ??= setInterval(() => void this.checkWorkers(), WORKER_WATCH_INTERVAL_MS);
    }
    teardown() {
        if (!this.workerWatcher) {
            return;
        }
        clearInterval(this.workerWatcher);
        this.workerWatcher = undefined;
    }
    async checkWorkers() {
        let isPresent;
        try {
            const suffix = `:w:${ImmichWorker.Microservices}`;
            const workers = await this.getQueue(QueueName.BackgroundTask).getWorkers();
            isPresent = workers.some((worker) => worker.rawname?.endsWith(suffix));
        }
        catch {
            return;
        }
        if (this.microservicesPresent !== isPresent) {
            if (isPresent) {
                this.logger.log('Microservices worker connected.');
            }
            else {
                this.logger.warn('No microservices worker is connected. Background jobs will not be processed until one is running.');
            }
        }
        this.microservicesPresent = isPresent;
    }
    async run({ name, data }) {
        const item = this.handlers[name];
        if (!item) {
            this.logger.warn(`Skipping unknown job: "${name}"`);
            return JobStatus.Skipped;
        }
        return item.handler(data);
    }
    setConcurrency(queueName, concurrency) {
        const worker = this.workers[queueName];
        if (!worker) {
            this.logger.warn(`Unable to set queue concurrency, worker not found: '${queueName}'`);
            return;
        }
        worker.concurrency = concurrency;
    }
    async isActive(name) {
        const queue = this.getQueue(name);
        const count = await queue.getActiveCount();
        return count > 0;
    }
    async isPaused(name) {
        return this.getQueue(name).isPaused();
    }
    pause(name) {
        return this.getQueue(name).pause();
    }
    resume(name) {
        return this.getQueue(name).resume();
    }
    empty(name) {
        return this.getQueue(name).drain();
    }
    clear(name, type) {
        return this.getQueue(name).clean(0, 1000, type);
    }
    getJobCounts(name) {
        return this.getQueue(name).getJobCounts('active', 'completed', 'failed', 'delayed', 'waiting');
    }
    getQueueName(name) {
        return this.handlers[name].queueName;
    }
    async queueAll(items) {
        if (items.length === 0) {
            return;
        }
        const promises = [];
        const itemsByQueue = {};
        for (const item of items) {
            const queueName = this.getQueueName(item.name);
            const job = {
                name: item.name,
                data: item.data || {},
                options: this.getJobOptions(item) || undefined,
            };
            if (job.options?.jobId || job.options?.deduplication) {
                promises.push(this.getQueue(queueName).add(item.name, item.data, job.options));
            }
            else {
                itemsByQueue[queueName] ||= [];
                itemsByQueue[queueName].push(job);
            }
        }
        for (const [queueName, jobs] of Object.entries(itemsByQueue)) {
            const queue = this.getQueue(queueName);
            promises.push(queue.addBulk(jobs));
        }
        await Promise.all(promises);
    }
    async queue(item) {
        return this.queueAll([item]);
    }
    async waitForQueueCompletion(...queues) {
        const getPending = async () => {
            const results = await Promise.all(queues.map(async (name) => ({ pending: await this.isActive(name), name })));
            return results.filter(({ pending }) => pending).map(({ name }) => name);
        };
        let pending = await getPending();
        while (pending.length > 0) {
            this.logger.verbose(`Waiting for ${pending[0]} queue to stop...`);
            await setTimeout(1000);
            pending = await getPending();
        }
    }
    async searchJobs(name, dto) {
        const items = new Set(dto.status ?? Object.values(QueueJobStatus));
        if (items.delete(QueueJobStatus.Paused)) {
            items.add(QueueJobStatus.Waiting);
        }
        const jobs = await this.getQueue(name).getJobs([...items], 0, 1000);
        return jobs.map((job) => {
            const { id, name, timestamp, data } = job;
            return { id, name: name, timestamp, data };
        });
    }
    getJobOptions(item) {
        switch (item.name) {
            case JobName.NotifyAlbumUpdate: {
                return {
                    jobId: `${item.data.id}/${item.data.recipientId}`,
                    delay: item.data?.delay,
                };
            }
            case JobName.StorageTemplateMigrationSingle: {
                return { jobId: item.data.id };
            }
            case JobName.PersonGenerateThumbnail: {
                return { priority: 1 };
            }
            case JobName.FacialRecognitionQueueAll: {
                return { deduplication: { id: JobName.FacialRecognitionQueueAll } };
            }
            case JobName.VersionCheck: {
                return { deduplication: { id: JobName.VersionCheck } };
            }
            case JobName.DatabaseBackup: {
                return { deduplication: { id: JobName.DatabaseBackup } };
            }
            default: {
                return null;
            }
        }
    }
    getQueue(queue) {
        return this.moduleRef.get(getQueueToken(queue), { strict: false });
    }
    async removeJob(name, jobID) {
        const existingJob = await this.getQueue(this.getQueueName(name)).getJob(jobID);
        if (existingJob) {
            await existingJob.remove();
        }
    }
};
JobRepository = JobRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ModuleRef,
        ConfigRepository,
        EventRepository,
        LoggingRepository])
], JobRepository);
export { JobRepository };
//# sourceMappingURL=job.repository.js.map
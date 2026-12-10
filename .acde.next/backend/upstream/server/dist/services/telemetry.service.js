var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { snakeCase } from 'lodash-es';
import { OnEvent } from "../decorators.js";
import { ImmichWorker, JobStatus } from "../enum.js";
import { BaseService } from "./base.service.js";
export class TelemetryService extends BaseService {
    async onBootstrap() {
        const userCount = await this.userRepository.getCount();
        this.telemetryRepository.api.addToGauge('immich.users.total', userCount);
    }
    onUserCreate() {
        this.telemetryRepository.api.addToGauge(`immich.users.total`, 1);
    }
    onUserTrash() {
        this.telemetryRepository.api.addToGauge(`immich.users.total`, -1);
    }
    onUserRestore() {
        this.telemetryRepository.api.addToGauge(`immich.users.total`, 1);
    }
    onJobStart(...[queueName]) {
        const queueMetric = `immich.queues.${snakeCase(queueName)}.active`;
        this.telemetryRepository.jobs.addToGauge(queueMetric, 1);
    }
    onJobSuccess({ job, response }) {
        if (!(response && Object.values(JobStatus).includes(response))) {
            return;
        }
        const jobMetric = `immich.jobs.${snakeCase(job.name)}.${response}`;
        this.telemetryRepository.jobs.addToCounter(jobMetric, 1);
    }
    onJobError({ job }) {
        const jobMetric = `immich.jobs.${snakeCase(job.name)}.${JobStatus.Failed}`;
        this.telemetryRepository.jobs.addToCounter(jobMetric, 1);
    }
    onJobComplete(...[queueName]) {
        const queueMetric = `immich.queues.${snakeCase(queueName)}.active`;
        this.telemetryRepository.jobs.addToGauge(queueMetric, -1);
    }
    onQueueStart({ name }) {
        this.telemetryRepository.jobs.addToCounter(`immich.queues.${snakeCase(name)}.started`, 1);
    }
}
__decorate([
    OnEvent({ name: 'AppBootstrap', workers: [ImmichWorker.Api] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TelemetryService.prototype, "onBootstrap", null);
__decorate([
    OnEvent({ name: 'UserCreate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onUserCreate", null);
__decorate([
    OnEvent({ name: 'UserTrash' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onUserTrash", null);
__decorate([
    OnEvent({ name: 'UserRestore' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onUserRestore", null);
__decorate([
    OnEvent({ name: 'JobStart' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onJobStart", null);
__decorate([
    OnEvent({ name: 'JobSuccess' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onJobSuccess", null);
__decorate([
    OnEvent({ name: 'JobError' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onJobError", null);
__decorate([
    OnEvent({ name: 'JobComplete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onJobComplete", null);
__decorate([
    OnEvent({ name: 'QueueStart' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelemetryService.prototype, "onQueueStart", null);
//# sourceMappingURL=telemetry.service.js.map
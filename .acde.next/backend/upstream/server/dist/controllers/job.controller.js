var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import * as openapi_import_1 from "../dtos/queue-legacy.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { JobCreateDto } from "../dtos/job.dto.js";
import { QueueCommandDto, QueueNameParamDto } from "../dtos/queue.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { JobService } from "../services/job.service.js";
import { QueueService } from "../services/queue.service.js";
let JobController = class JobController {
    service;
    queueService;
    constructor(service, queueService) {
        this.service = service;
        this.queueService = queueService;
    }
    getQueuesLegacy(auth) {
        return this.queueService.getAllLegacy(auth);
    }
    createJob(dto) {
        return this.service.create(dto);
    }
    runQueueCommandLegacy({ name }, dto) {
        return this.queueService.runCommandLegacy(name, dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.JobRead, admin: true }),
    Endpoint({
        summary: 'Retrieve queue counts and status',
        description: 'Retrieve the counts of the current queue, as well as the current status.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').deprecated('v2.4.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.QueuesResponseLegacyDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], JobController.prototype, "getQueuesLegacy", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.JobCreate, admin: true }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Create a manual job',
        description: 'Run a specific job. Most jobs are queued automatically, but this endpoint allows for manual creation of a handful of jobs, including various cleanup tasks, as well as creating a new database backup.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [JobCreateDto]),
    __metadata("design:returntype", Promise)
], JobController.prototype, "createJob", null);
__decorate([
    Put(':name'),
    Authenticated({ permission: Permission.JobCreate, admin: true }),
    Endpoint({
        summary: 'Run jobs',
        description: 'Queue all assets for a specific job type. Defaults to only queueing assets that have not yet been processed, but the force command can be used to re-process all assets.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').deprecated('v2.4.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.QueueResponseLegacyDto }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueueNameParamDto,
        QueueCommandDto]),
    __metadata("design:returntype", Promise)
], JobController.prototype, "runQueueCommandLegacy", null);
JobController = __decorate([
    ApiTags(ApiTag.Jobs),
    Controller('jobs'),
    __metadata("design:paramtypes", [JobService,
        QueueService])
], JobController);
export { JobController };
//# sourceMappingURL=job.controller.js.map
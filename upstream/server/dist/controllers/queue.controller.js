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
import * as openapi_import_1 from "../dtos/queue.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { QueueDeleteDto, QueueJobSearchDto, QueueNameParamDto, QueueUpdateDto, } from "../dtos/queue.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { QueueService } from "../services/queue.service.js";
let QueueController = class QueueController {
    service;
    constructor(service) {
        this.service = service;
    }
    getQueues(auth) {
        return this.service.getAll(auth);
    }
    getQueue(auth, { name }) {
        return this.service.get(auth, name);
    }
    updateQueue(auth, { name }, dto) {
        return this.service.update(auth, name, dto);
    }
    getQueueJobs(auth, { name }, dto) {
        return this.service.searchJobs(auth, name, dto);
    }
    emptyQueue(auth, { name }, dto) {
        return this.service.emptyQueue(auth, name, dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.QueueRead, admin: true }),
    Endpoint({
        summary: 'List all queues',
        description: 'Retrieves a list of queues.',
        history: new HistoryBuilder().added('v2.4.0').alpha('v2.4.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.QueueResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], QueueController.prototype, "getQueues", null);
__decorate([
    Get(':name'),
    Authenticated({ permission: Permission.QueueRead, admin: true }),
    Endpoint({
        summary: 'Retrieve a queue',
        description: 'Retrieves a specific queue by its name.',
        history: new HistoryBuilder().added('v2.4.0').alpha('v2.4.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.QueueResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, QueueNameParamDto]),
    __metadata("design:returntype", Promise)
], QueueController.prototype, "getQueue", null);
__decorate([
    Put(':name'),
    Authenticated({ permission: Permission.QueueUpdate, admin: true }),
    Endpoint({
        summary: 'Update a queue',
        description: 'Change the paused status of a specific queue.',
        history: new HistoryBuilder().added('v2.4.0').alpha('v2.4.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.QueueResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, QueueNameParamDto,
        QueueUpdateDto]),
    __metadata("design:returntype", Promise)
], QueueController.prototype, "updateQueue", null);
__decorate([
    Get(':name/jobs'),
    Authenticated({ permission: Permission.QueueJobRead, admin: true }),
    Endpoint({
        summary: 'Retrieve queue jobs',
        description: 'Retrieves a list of queue jobs from the specified queue.',
        history: new HistoryBuilder().added('v2.4.0').alpha('v2.4.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.QueueJobResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, QueueNameParamDto,
        QueueJobSearchDto]),
    __metadata("design:returntype", Promise)
], QueueController.prototype, "getQueueJobs", null);
__decorate([
    Delete(':name/jobs'),
    Authenticated({ permission: Permission.QueueJobDelete, admin: true }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Empty a queue',
        description: 'Removes all jobs from the specified queue.',
        history: new HistoryBuilder().added('v2.4.0').alpha('v2.4.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, QueueNameParamDto, QueueDeleteDto]),
    __metadata("design:returntype", Promise)
], QueueController.prototype, "emptyQueue", null);
QueueController = __decorate([
    ApiTags(ApiTag.Queues),
    Controller('queues'),
    __metadata("design:paramtypes", [QueueService])
], QueueController);
export { QueueController };
//# sourceMappingURL=queue.controller.js.map
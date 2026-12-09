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
import * as openapi_import_1 from "../dtos/sync.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, Header, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { SyncAckDeleteDto, SyncAckSetDto, SyncStreamDto } from "../dtos/sync.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { GlobalExceptionFilter } from "../middleware/global-exception.filter.js";
import { SyncService } from "../services/sync.service.js";
let SyncController = class SyncController {
    service;
    errorService;
    constructor(service, errorService) {
        this.service = service;
        this.errorService = errorService;
    }
    async getSyncStream(auth, req, res, dto) {
        try {
            await this.service.stream(auth, res, dto);
        }
        catch (error) {
            this.errorService.handleError(req, res, error);
        }
    }
    getSyncAck(auth) {
        return this.service.getAcks(auth);
    }
    sendSyncAck(auth, dto) {
        return this.service.setAcks(auth, dto);
    }
    deleteSyncAck(auth, dto) {
        return this.service.deleteAcks(auth, dto);
    }
};
__decorate([
    Post('stream'),
    Authenticated({ permission: Permission.SyncStream }),
    Header('Content-Type', 'application/jsonlines+json'),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Stream sync changes',
        description: 'Retrieve a JSON lines streamed response of changes for synchronization. This endpoint is used by the mobile app to efficiently stay up to date with changes.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Auth()),
    __param(1, Req()),
    __param(2, Res()),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object, SyncStreamDto]),
    __metadata("design:returntype", Promise)
], SyncController.prototype, "getSyncStream", null);
__decorate([
    Get('ack'),
    Authenticated({ permission: Permission.SyncCheckpointRead }),
    Endpoint({
        summary: 'Retrieve acknowledgements',
        description: 'Retrieve the synchronization acknowledgments for the current session.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.SyncAckDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncController.prototype, "getSyncAck", null);
__decorate([
    Post('ack'),
    Authenticated({ permission: Permission.SyncCheckpointUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Acknowledge changes',
        description: 'Send a list of synchronization acknowledgements to confirm that the latest changes have been received.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SyncAckSetDto]),
    __metadata("design:returntype", void 0)
], SyncController.prototype, "sendSyncAck", null);
__decorate([
    Delete('ack'),
    Authenticated({ permission: Permission.SyncCheckpointDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete acknowledgements',
        description: 'Delete specific synchronization acknowledgments.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SyncAckDeleteDto]),
    __metadata("design:returntype", Promise)
], SyncController.prototype, "deleteSyncAck", null);
SyncController = __decorate([
    ApiTags(ApiTag.Sync),
    Controller('sync'),
    __metadata("design:paramtypes", [SyncService,
        GlobalExceptionFilter])
], SyncController);
export { SyncController };
//# sourceMappingURL=sync.controller.js.map
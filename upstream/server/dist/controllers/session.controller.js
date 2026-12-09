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
import * as openapi_import_1 from "../dtos/session.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { SessionCreateDto, SessionUpdateDto, } from "../dtos/session.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { SessionService } from "../services/session.service.js";
import { UUIDParamDto } from "../validation.js";
let SessionController = class SessionController {
    service;
    constructor(service) {
        this.service = service;
    }
    createSession(auth, dto) {
        return this.service.create(auth, dto);
    }
    getSessions(auth) {
        return this.service.getAll(auth);
    }
    deleteAllSessions(auth) {
        return this.service.deleteAll(auth);
    }
    updateSession(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateSessionV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteSession(auth, { id }) {
        return this.service.delete(auth, id);
    }
    lockSession(auth, { id }) {
        return this.service.lock(auth, id);
    }
};
__decorate([
    Post(),
    Authenticated({ permission: Permission.SessionCreate }),
    Endpoint({
        summary: 'Create a session',
        description: 'Create a session as a child to the current session. This endpoint is used for casting.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.SessionCreateResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SessionCreateDto]),
    __metadata("design:returntype", Promise)
], SessionController.prototype, "createSession", null);
__decorate([
    Get(),
    Authenticated({ permission: Permission.SessionRead }),
    Endpoint({
        summary: 'Retrieve sessions',
        description: 'Retrieve a list of sessions for the user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.SessionResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionController.prototype, "getSessions", null);
__decorate([
    Delete(),
    Authenticated({ permission: Permission.SessionDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete all sessions',
        description: 'Delete all sessions for the user. This will not delete the current session.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionController.prototype, "deleteAllSessions", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.SessionUpdate }),
    Endpoint({
        summary: 'Update a session',
        description: 'Update a specific session identified by id.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.SessionResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        SessionUpdateDto]),
    __metadata("design:returntype", Promise)
], SessionController.prototype, "updateSession", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.SessionUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.SessionResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        SessionUpdateDto]),
    __metadata("design:returntype", Promise)
], SessionController.prototype, "updateSessionV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.SessionDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a session',
        description: 'Delete a specific session by id.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], SessionController.prototype, "deleteSession", null);
__decorate([
    Post(':id/lock'),
    Authenticated({ permission: Permission.SessionLock }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Lock a session',
        description: 'Lock a specific session by id.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], SessionController.prototype, "lockSession", null);
SessionController = __decorate([
    ApiTags(ApiTag.Sessions),
    Controller('sessions'),
    __metadata("design:paramtypes", [SessionService])
], SessionController);
export { SessionController };
//# sourceMappingURL=session.controller.js.map
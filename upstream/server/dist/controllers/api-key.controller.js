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
import * as openapi_import_1 from "../dtos/api-key.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { ApiKeyCreateDto, ApiKeyUpdateDto } from "../dtos/api-key.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { ApiKeyService } from "../services/api-key.service.js";
import { UUIDParamDto } from "../validation.js";
let ApiKeyController = class ApiKeyController {
    service;
    constructor(service) {
        this.service = service;
    }
    createApiKey(auth, dto) {
        return this.service.create(auth, dto);
    }
    getApiKeys(auth) {
        return this.service.getAll(auth);
    }
    async getMyApiKey(auth) {
        return this.service.getMine(auth);
    }
    getApiKey(auth, { id }) {
        return this.service.getById(auth, id);
    }
    updateApiKey(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateApiKeyV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    rotateApiKey(auth, { id }) {
        return this.service.rotate(auth, id);
    }
    deleteApiKey(auth, { id }) {
        return this.service.delete(auth, id);
    }
};
__decorate([
    Post(),
    Authenticated({ permission: Permission.ApiKeyCreate }),
    Endpoint({
        summary: 'Create an API key',
        description: 'Creates a new API key. It will be limited to the permissions specified.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.ApiKeyCreateResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ApiKeyCreateDto]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "createApiKey", null);
__decorate([
    Get(),
    Authenticated({ permission: Permission.ApiKeyRead }),
    Endpoint({
        summary: 'List all API keys',
        description: 'Retrieve all API keys of the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.ApiKeyResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "getApiKeys", null);
__decorate([
    Get('me'),
    Authenticated({ permission: false }),
    Endpoint({
        summary: 'Retrieve the current API key',
        description: 'Retrieve the API key that is used to access this endpoint.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ApiKeyResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "getMyApiKey", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.ApiKeyRead }),
    Endpoint({
        summary: 'Retrieve an API key',
        description: 'Retrieve an API key by its ID. The current user must own this API key.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ApiKeyResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "getApiKey", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.ApiKeyUpdate }),
    Endpoint({
        summary: 'Update an API key',
        description: 'Updates the name and permissions of an API key by its ID. The current user must own this API key.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ApiKeyResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        ApiKeyUpdateDto]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "updateApiKey", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.ApiKeyUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ApiKeyResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        ApiKeyUpdateDto]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "updateApiKeyV3", null);
__decorate([
    Post(':id/rotate'),
    Authenticated({ permission: Permission.ApiKeyRotate }),
    Endpoint({
        summary: 'Rotate an API key',
        description: 'Generates a new secret for an API key, immediately invalidating the previous one. The current user must own this API key.',
        history: new HistoryBuilder().added('v3'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.ApiKeyCreateResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "rotateApiKey", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.ApiKeyDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete an API key',
        description: 'Deletes an API key identified by its ID. The current user must own this API key.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ApiKeyController.prototype, "deleteApiKey", null);
ApiKeyController = __decorate([
    ApiTags(ApiTag.ApiKeys),
    Controller('api-keys'),
    __metadata("design:paramtypes", [ApiKeyService])
], ApiKeyController);
export { ApiKeyController };
//# sourceMappingURL=api-key.controller.js.map
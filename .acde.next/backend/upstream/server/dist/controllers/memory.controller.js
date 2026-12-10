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
import * as openapi_import_1 from "../dtos/memory.dto.js";
import * as openapi_import_2 from "../dtos/asset-ids.response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { MemoryCreateDto, MemorySearchDto, MemoryUpdateDto, } from "../dtos/memory.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { MemoryService } from "../services/memory.service.js";
import { UUIDParamDto } from "../validation.js";
let MemoryController = class MemoryController {
    service;
    constructor(service) {
        this.service = service;
    }
    searchMemories(auth, dto) {
        return this.service.search(auth, dto);
    }
    createMemory(auth, dto) {
        return this.service.create(auth, dto);
    }
    memoriesStatistics(auth, dto) {
        return this.service.statistics(auth, dto);
    }
    getMemory(auth, { id }) {
        return this.service.get(auth, id);
    }
    updateMemory(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateMemoryV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteMemory(auth, { id }) {
        return this.service.remove(auth, id);
    }
    addMemoryAssets(auth, { id }, dto) {
        return this.service.addAssets(auth, id, dto);
    }
    removeMemoryAssets(auth, dto, { id }) {
        return this.service.removeAssets(auth, id, dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.MemoryRead }),
    Endpoint({
        summary: 'Retrieve memories',
        description: 'Retrieve a list of memories. Memories are sorted descending by creation date by default, although they can also be sorted in ascending order, or randomly.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.MemoryResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MemorySearchDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "searchMemories", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.MemoryCreate }),
    Endpoint({
        summary: 'Create a memory',
        description: 'Create a new memory by providing a name, description, and a list of asset IDs to include in the memory.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.MemoryResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MemoryCreateDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "createMemory", null);
__decorate([
    Get('statistics'),
    Authenticated({ permission: Permission.MemoryStatistics }),
    Endpoint({
        summary: 'Retrieve memories statistics',
        description: 'Retrieve statistics about memories, such as total count and other relevant metrics.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.MemoryStatisticsResponseDto }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MemorySearchDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "memoriesStatistics", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.MemoryRead }),
    Endpoint({
        summary: 'Retrieve a memory',
        description: 'Retrieve a specific memory by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.MemoryResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "getMemory", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.MemoryUpdate }),
    Endpoint({
        summary: 'Update a memory',
        description: 'Update an existing memory by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.MemoryResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        MemoryUpdateDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "updateMemory", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.MemoryUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.MemoryResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        MemoryUpdateDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "updateMemoryV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.MemoryDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a memory',
        description: 'Delete a specific memory by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "deleteMemory", null);
__decorate([
    Put(':id/assets'),
    Authenticated({ permission: Permission.MemoryAssetCreate }),
    Endpoint({
        summary: 'Add assets to a memory',
        description: 'Add a list of asset IDs to a specific memory.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        BulkIdsDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "addMemoryAssets", null);
__decorate([
    Delete(':id/assets'),
    Authenticated({ permission: Permission.MemoryAssetDelete }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Remove assets from a memory',
        description: 'Remove a list of asset IDs from a specific memory.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: [openapi_import_2.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __param(2, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, BulkIdsDto,
        UUIDParamDto]),
    __metadata("design:returntype", Promise)
], MemoryController.prototype, "removeMemoryAssets", null);
MemoryController = __decorate([
    ApiTags(ApiTag.Memories),
    Controller('memories'),
    __metadata("design:paramtypes", [MemoryService])
], MemoryController);
export { MemoryController };
//# sourceMappingURL=memory.controller.js.map
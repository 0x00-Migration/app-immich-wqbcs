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
import * as openapi_import_1 from "../dtos/stack.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { StackCreateDto, StackSearchDto, StackUpdateDto } from "../dtos/stack.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { StackService } from "../services/stack.service.js";
import { UUIDAssetIDParamDto, UUIDParamDto } from "../validation.js";
let StackController = class StackController {
    service;
    constructor(service) {
        this.service = service;
    }
    searchStacks(auth, query) {
        return this.service.search(auth, query);
    }
    createStack(auth, dto) {
        return this.service.create(auth, dto);
    }
    deleteStacks(auth, dto) {
        return this.service.deleteAll(auth, dto);
    }
    getStack(auth, { id }) {
        return this.service.get(auth, id);
    }
    updateStack(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateStackV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteStack(auth, { id }) {
        return this.service.delete(auth, id);
    }
    removeAssetFromStack(auth, dto) {
        return this.service.removeAsset(auth, dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.StackRead }),
    Endpoint({
        summary: 'Retrieve stacks',
        description: 'Retrieve a list of stacks.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.StackResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, StackSearchDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "searchStacks", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.StackCreate }),
    Endpoint({
        summary: 'Create a stack',
        description: 'Create a new stack by providing a name and a list of asset IDs to include in the stack. If any of the provided asset IDs are primary assets of an existing stack, the existing stack will be merged into the newly created stack.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.StackResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, StackCreateDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "createStack", null);
__decorate([
    Delete(),
    Authenticated({ permission: Permission.StackDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete stacks',
        description: 'Delete multiple stacks by providing a list of stack IDs.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, BulkIdsDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "deleteStacks", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.StackRead }),
    Endpoint({
        summary: 'Retrieve a stack',
        description: 'Retrieve a specific stack by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.StackResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "getStack", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.StackUpdate }),
    Endpoint({
        summary: 'Update a stack',
        description: 'Update an existing stack by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.StackResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        StackUpdateDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "updateStack", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.StackUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.StackResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        StackUpdateDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "updateStackV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.StackDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a stack',
        description: 'Delete a specific stack by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "deleteStack", null);
__decorate([
    Delete(':id/assets/:assetId'),
    Authenticated({ permission: Permission.StackUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Remove an asset from a stack',
        description: 'Remove a specific asset from a stack by providing the stack ID and asset ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDAssetIDParamDto]),
    __metadata("design:returntype", Promise)
], StackController.prototype, "removeAssetFromStack", null);
StackController = __decorate([
    ApiTags(ApiTag.Stacks),
    Controller('stacks'),
    __metadata("design:paramtypes", [StackService])
], StackController);
export { StackController };
//# sourceMappingURL=stack.controller.js.map
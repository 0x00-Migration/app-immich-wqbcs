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
import * as openapi_import_1 from "../dtos/tag.dto.js";
import * as openapi_import_2 from "../dtos/asset-ids.response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { TagBulkAssetsDto, TagCreateDto, TagUpdateDto, TagUpsertDto, } from "../dtos/tag.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { TagService } from "../services/tag.service.js";
import { UUIDParamDto } from "../validation.js";
let TagController = class TagController {
    service;
    constructor(service) {
        this.service = service;
    }
    createTag(auth, dto) {
        return this.service.create(auth, dto);
    }
    getAllTags(auth) {
        return this.service.getAll(auth);
    }
    upsertTags(auth, dto) {
        return this.service.upsert(auth, dto);
    }
    bulkTagAssets(auth, dto) {
        return this.service.bulkTagAssets(auth, dto);
    }
    getTagById(auth, { id }) {
        return this.service.get(auth, id);
    }
    updateTag(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateTagV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteTag(auth, { id }) {
        return this.service.remove(auth, id);
    }
    tagAssets(auth, { id }, dto) {
        return this.service.addAssets(auth, id, dto);
    }
    untagAssets(auth, dto, { id }) {
        return this.service.removeAssets(auth, id, dto);
    }
};
__decorate([
    Post(),
    Authenticated({ permission: Permission.TagCreate }),
    Endpoint({
        summary: 'Create a tag',
        description: 'Create a new tag by providing a name and optional color.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.TagResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, TagCreateDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "createTag", null);
__decorate([
    Get(),
    Authenticated({ permission: Permission.TagRead }),
    Endpoint({
        summary: 'Retrieve tags',
        description: 'Retrieve a list of all tags.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.TagResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "getAllTags", null);
__decorate([
    Put(),
    Authenticated({ permission: Permission.TagCreate }),
    Endpoint({
        summary: 'Upsert tags',
        description: 'Create or update multiple tags in a single request.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.TagResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, TagUpsertDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "upsertTags", null);
__decorate([
    Put('assets'),
    Authenticated({ permission: Permission.TagAsset }),
    Endpoint({
        summary: 'Tag assets',
        description: 'Add multiple tags to multiple assets in a single request.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.TagBulkAssetsResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, TagBulkAssetsDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "bulkTagAssets", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.TagRead }),
    Endpoint({
        summary: 'Retrieve a tag',
        description: 'Retrieve a specific tag by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.TagResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "getTagById", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.TagUpdate }),
    Endpoint({
        summary: 'Update a tag',
        description: 'Update an existing tag identified by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.TagResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto, TagUpdateDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "updateTag", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.TagUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.TagResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        TagUpdateDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "updateTagV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.TagDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a tag',
        description: 'Delete a specific tag by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "deleteTag", null);
__decorate([
    Put(':id/assets'),
    Authenticated({ permission: Permission.TagAsset }),
    Endpoint({
        summary: 'Tag assets',
        description: 'Add a tag to all the specified assets.',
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
], TagController.prototype, "tagAssets", null);
__decorate([
    Delete(':id/assets'),
    Authenticated({ permission: Permission.TagAsset }),
    Endpoint({
        summary: 'Untag assets',
        description: 'Remove a tag from all the specified assets.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __param(2, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, BulkIdsDto,
        UUIDParamDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "untagAssets", null);
TagController = __decorate([
    ApiTags(ApiTag.Tags),
    Controller('tags'),
    __metadata("design:paramtypes", [TagService])
], TagController);
export { TagController };
//# sourceMappingURL=tag.controller.js.map
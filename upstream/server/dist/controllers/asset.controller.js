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
import * as openapi_import_1 from "../dtos/asset.dto.js";
import * as openapi_import_2 from "../dtos/asset-response.dto.js";
import * as openapi_import_3 from "../dtos/ocr.dto.js";
import * as openapi_import_4 from "../dtos/editing.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AssetBulkDeleteDto, AssetBulkUpdateDto, AssetCopyDto, AssetJobsDto, AssetMetadataBulkDeleteDto, AssetMetadataBulkUpsertDto, AssetMetadataRouteParams, AssetMetadataUpsertDto, AssetStatsDto, UpdateAssetDto, } from "../dtos/asset.dto.js";
import { AssetEditsCreateDto } from "../dtos/editing.dto.js";
import { ApiTag, Permission, RouteKey } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { AssetService } from "../services/asset.service.js";
import { UUIDParamDto } from "../validation.js";
let AssetController = class AssetController {
    service;
    constructor(service) {
        this.service = service;
    }
    getAssetStatistics(auth, dto) {
        return this.service.getStatistics(auth, dto);
    }
    runAssetJobs(auth, dto) {
        return this.service.run(auth, dto);
    }
    updateAssets(auth, dto) {
        return this.service.updateAll(auth, dto);
    }
    updateAssetsV3(auth, dto) {
        return this.service.updateAll(auth, dto);
    }
    deleteAssets(auth, dto) {
        return this.service.deleteAll(auth, dto);
    }
    getAssetInfo(auth, { id }) {
        return this.service.get(auth, id);
    }
    copyAsset(auth, dto) {
        return this.service.copy(auth, dto);
    }
    updateBulkAssetMetadata(auth, dto) {
        return this.service.upsertBulkMetadata(auth, dto);
    }
    deleteBulkAssetMetadata(auth, dto) {
        return this.service.deleteBulkMetadata(auth, dto);
    }
    updateAsset(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateAssetV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    getAssetMetadata(auth, { id }) {
        return this.service.getMetadata(auth, id);
    }
    getAssetOcr(auth, { id }) {
        return this.service.getOcr(auth, id);
    }
    updateAssetMetadata(auth, { id }, dto) {
        return this.service.upsertMetadata(auth, id, dto);
    }
    getAssetMetadataByKey(auth, { id, key }) {
        return this.service.getMetadataByKey(auth, id, key);
    }
    deleteAssetMetadata(auth, { id, key }) {
        return this.service.deleteMetadataByKey(auth, id, key);
    }
    getAssetEdits(auth, { id }) {
        return this.service.getAssetEdits(auth, id);
    }
    editAsset(auth, { id }, dto) {
        return this.service.editAsset(auth, id, dto);
    }
    removeAssetEdits(auth, { id }) {
        return this.service.removeAssetEdits(auth, id);
    }
};
__decorate([
    Get('statistics'),
    Authenticated({ permission: Permission.AssetStatistics }),
    Endpoint({
        summary: 'Get asset statistics',
        description: 'Retrieve various statistics about the assets owned by the authenticated user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AssetStatsResponseDto }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetStatsDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAssetStatistics", null);
__decorate([
    Post('jobs'),
    Authenticated({ permission: Permission.JobCreate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Run an asset job',
        description: 'Run a specific job on a set of assets.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetJobsDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "runAssetJobs", null);
__decorate([
    Put(),
    Authenticated({ permission: Permission.AssetUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Update assets',
        description: 'Updates multiple assets at the same time.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetBulkUpdateDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "updateAssets", null);
__decorate([
    Patch(),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.AssetUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetBulkUpdateDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "updateAssetsV3", null);
__decorate([
    Delete(),
    Authenticated({ permission: Permission.AssetDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete assets',
        description: 'Deletes multiple assets at the same time.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetBulkDeleteDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "deleteAssets", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.AssetRead, sharedLink: true }),
    Endpoint({
        summary: 'Retrieve an asset',
        description: 'Retrieve detailed information about a specific asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.AssetResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAssetInfo", null);
__decorate([
    Put('copy'),
    Authenticated({ permission: Permission.AssetCopy }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Copy asset',
        description: 'Copy asset information like albums, tags, etc. from one asset to another.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetCopyDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "copyAsset", null);
__decorate([
    Put('metadata'),
    Authenticated({ permission: Permission.AssetUpdate }),
    Endpoint({
        summary: 'Upsert asset metadata',
        description: 'Upsert metadata key-value pairs for multiple assets.',
        history: new HistoryBuilder().added('v1').beta('v2.5.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.AssetMetadataBulkResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetMetadataBulkUpsertDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "updateBulkAssetMetadata", null);
__decorate([
    Delete('metadata'),
    Authenticated({ permission: Permission.AssetUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete asset metadata',
        description: 'Delete metadata key-value pairs for multiple assets.',
        history: new HistoryBuilder().added('v1').beta('v2.5.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetMetadataBulkDeleteDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "deleteBulkAssetMetadata", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.AssetUpdate }),
    Endpoint({
        summary: 'Update an asset',
        description: 'Update information of a specific asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.AssetResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UpdateAssetDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "updateAsset", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.AssetUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.AssetResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UpdateAssetDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "updateAssetV3", null);
__decorate([
    Get(':id/metadata'),
    Authenticated({ permission: Permission.AssetRead }),
    Endpoint({
        summary: 'Get asset metadata',
        description: 'Retrieve all metadata key-value pairs associated with the specified asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.AssetMetadataResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAssetMetadata", null);
__decorate([
    Get(':id/ocr'),
    Authenticated({ permission: Permission.AssetRead }),
    Endpoint({
        summary: 'Retrieve asset OCR data',
        description: 'Retrieve all OCR (Optical Character Recognition) data associated with the specified asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_3.AssetOcrResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAssetOcr", null);
__decorate([
    Put(':id/metadata'),
    Authenticated({ permission: Permission.AssetUpdate }),
    Endpoint({
        summary: 'Update asset metadata',
        description: 'Update or add metadata key-value pairs for the specified asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.AssetMetadataResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetMetadataUpsertDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "updateAssetMetadata", null);
__decorate([
    Get(':id/metadata/:key'),
    Authenticated({ permission: Permission.AssetRead }),
    Endpoint({
        summary: 'Retrieve asset metadata by key',
        description: 'Retrieve the value of a specific metadata key associated with the specified asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AssetMetadataResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetMetadataRouteParams]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAssetMetadataByKey", null);
__decorate([
    Delete(':id/metadata/:key'),
    Authenticated({ permission: Permission.AssetUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete asset metadata by key',
        description: 'Delete a specific metadata key-value pair associated with the specified asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetMetadataRouteParams]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "deleteAssetMetadata", null);
__decorate([
    Get(':id/edits'),
    Authenticated({ permission: Permission.AssetEditGet }),
    Endpoint({
        summary: 'Retrieve edits for an existing asset',
        description: 'Retrieve a series of edit actions (crop, rotate, mirror) associated with the specified asset.',
        history: new HistoryBuilder().added('v2.5.0').beta('v2.5.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_4.AssetEditsResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAssetEdits", null);
__decorate([
    Put(':id/edits'),
    Authenticated({ permission: Permission.AssetEditCreate }),
    Endpoint({
        summary: 'Apply edits to an existing asset',
        description: 'Apply a series of edit actions (crop, rotate, mirror) to the specified asset.',
        history: new HistoryBuilder().added('v2.5.0').beta('v2.5.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_4.AssetEditsResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetEditsCreateDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "editAsset", null);
__decorate([
    Delete(':id/edits'),
    Authenticated({ permission: Permission.AssetEditDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Remove edits from an existing asset',
        description: 'Removes all edit actions (crop, rotate, mirror) associated with the specified asset.',
        history: new HistoryBuilder().added('v2.5.0').beta('v2.5.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "removeAssetEdits", null);
AssetController = __decorate([
    ApiTags(ApiTag.Assets),
    Controller(RouteKey.Asset),
    __metadata("design:paramtypes", [AssetService])
], AssetController);
export { AssetController };
//# sourceMappingURL=asset.controller.js.map
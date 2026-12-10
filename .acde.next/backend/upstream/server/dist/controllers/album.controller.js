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
import * as openapi_import_1 from "../dtos/album.dto.js";
import * as openapi_import_2 from "../dtos/map.dto.js";
import * as openapi_import_3 from "../dtos/asset-ids.response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AddUsersDto, AlbumUserParamDto, AlbumsAddAssetsDto, CreateAlbumDto, GetAlbumsDto, UpdateAlbumDto, UpdateAlbumUserDto, } from "../dtos/album.dto.js";
import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { AlbumService } from "../services/album.service.js";
import { UUIDParamDto } from "../validation.js";
let AlbumController = class AlbumController {
    service;
    constructor(service) {
        this.service = service;
    }
    getAllAlbums(auth, query) {
        return this.service.getAll(auth, query);
    }
    createAlbum(auth, dto) {
        return this.service.create(auth, dto);
    }
    getAlbumStatistics(auth) {
        return this.service.getStatistics(auth);
    }
    getAlbumInfo(auth, { id }) {
        return this.service.get(auth, id);
    }
    updateAlbumInfo(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteAlbum(auth, { id }) {
        return this.service.delete(auth, id);
    }
    getAlbumMapMarkers(auth, { id }) {
        return this.service.getMapMarkers(auth, id);
    }
    addAssetsToAlbum(auth, { id }, dto) {
        return this.service.addAssets(auth, id, dto);
    }
    addAssetsToAlbums(auth, dto) {
        return this.service.addAssetsToAlbums(auth, dto);
    }
    removeAssetFromAlbum(auth, dto, { id }) {
        return this.service.removeAssets(auth, id, dto);
    }
    addUsersToAlbum(auth, { id }, dto) {
        return this.service.addUsers(auth, id, dto);
    }
    updateAlbumUser(auth, { id, userId }, dto) {
        return this.service.updateUser(auth, id, userId, dto);
    }
    removeUserFromAlbum(auth, { id, userId }) {
        return this.service.removeUser(auth, id, userId);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.AlbumRead }),
    Endpoint({
        summary: 'List all albums',
        description: 'Retrieve a list of albums available to the authenticated user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.AlbumResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, GetAlbumsDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "getAllAlbums", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.AlbumCreate }),
    Endpoint({
        summary: 'Create an album',
        description: 'Create a new album. The album can also be created with initial users and assets.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.AlbumResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateAlbumDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "createAlbum", null);
__decorate([
    Get('statistics'),
    Authenticated({ permission: Permission.AlbumStatistics }),
    Endpoint({
        summary: 'Retrieve album statistics',
        description: 'Returns statistics about the albums available to the authenticated user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AlbumStatisticsResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "getAlbumStatistics", null);
__decorate([
    Authenticated({ permission: Permission.AlbumRead, sharedLink: true }),
    Get(':id'),
    Endpoint({
        summary: 'Retrieve an album',
        description: 'Retrieve information about a specific album by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AlbumResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "getAlbumInfo", null);
__decorate([
    Patch(':id'),
    Authenticated({ permission: Permission.AlbumUpdate }),
    Endpoint({
        summary: 'Update an album',
        description: 'Update the information of a specific album by its ID. This endpoint can be used to update the album name, description, sort order, etc. However, it is not used to add or remove assets or users from the album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AlbumResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UpdateAlbumDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "updateAlbumInfo", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.AlbumDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete an album',
        description: 'Delete a specific album by its ID. Note the album is initially trashed and then immediately scheduled for deletion, but relies on a background job to complete the process.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", void 0)
], AlbumController.prototype, "deleteAlbum", null);
__decorate([
    Authenticated({ permission: Permission.AlbumRead, sharedLink: true }),
    Get(':id/map-markers'),
    Endpoint({
        summary: 'Retrieve album map markers',
        description: 'Retrieve map marker information for a specific album by its ID.',
        history: new HistoryBuilder().added('v3'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.MapMarkerResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "getAlbumMapMarkers", null);
__decorate([
    Put(':id/assets'),
    Authenticated({ permission: Permission.AlbumAssetCreate }),
    Endpoint({
        summary: 'Add assets to an album',
        description: 'Add multiple assets to a specific album by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_3.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        BulkIdsDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "addAssetsToAlbum", null);
__decorate([
    Put('assets'),
    Authenticated({ permission: Permission.AlbumAssetCreate }),
    Endpoint({
        summary: 'Add assets to albums',
        description: 'Send a list of asset IDs and album IDs to add each asset to each album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AlbumsAddAssetsResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AlbumsAddAssetsDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "addAssetsToAlbums", null);
__decorate([
    Delete(':id/assets'),
    Authenticated({ permission: Permission.AlbumAssetDelete }),
    Endpoint({
        summary: 'Remove assets from an album',
        description: 'Remove multiple assets from a specific album by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_3.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __param(2, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, BulkIdsDto,
        UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "removeAssetFromAlbum", null);
__decorate([
    Put(':id/users'),
    Authenticated({ permission: Permission.AlbumUserCreate }),
    Endpoint({
        summary: 'Share album with users',
        description: 'Share an album with multiple users. Each user can be given a specific role in the album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AlbumResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AddUsersDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "addUsersToAlbum", null);
__decorate([
    Put(':id/user/:userId'),
    Authenticated({ permission: Permission.AlbumUserUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Update user role',
        description: 'Change the role for a specific user in a specific album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AlbumUserParamDto,
        UpdateAlbumUserDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "updateAlbumUser", null);
__decorate([
    Delete(':id/user/:userId'),
    Authenticated({ permission: Permission.AlbumUserDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Remove user from album',
        description: 'Remove a user from an album. Use an ID of "me" to leave a shared album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AlbumUserParamDto]),
    __metadata("design:returntype", Promise)
], AlbumController.prototype, "removeUserFromAlbum", null);
AlbumController = __decorate([
    ApiTags(ApiTag.Albums),
    Controller('albums'),
    __metadata("design:paramtypes", [AlbumService])
], AlbumController);
export { AlbumController };
//# sourceMappingURL=album.controller.js.map
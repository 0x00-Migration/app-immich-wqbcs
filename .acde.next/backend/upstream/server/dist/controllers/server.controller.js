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
import * as openapi_import_1 from "../dtos/server.dto.js";
import * as openapi_import_2 from "../dtos/license.dto.js";
import * as openapi_import_3 from "../dtos/system-metadata.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Put } from '@nestjs/common';
import { ApiNotFoundResponse, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { LicenseKeyDto } from "../dtos/license.dto.js";
import { ServerApkLinksDto, ServerMediaTypesResponseDto, ServerPingResponse, ServerVersionResponseDto, } from "../dtos/server.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { ServerService } from "../services/server.service.js";
import { SystemMetadataService } from "../services/system-metadata.service.js";
import { VersionService } from "../services/version.service.js";
let ServerController = class ServerController {
    service;
    systemMetadataService;
    versionService;
    constructor(service, systemMetadataService, versionService) {
        this.service = service;
        this.systemMetadataService = systemMetadataService;
        this.versionService = versionService;
    }
    getAboutInfo() {
        return this.service.getAboutInfo();
    }
    getApkLinks() {
        return this.service.getApkLinks();
    }
    getStorage() {
        return this.service.getStorage();
    }
    pingServer() {
        return this.service.ping();
    }
    getServerVersion() {
        return this.versionService.getVersion();
    }
    getVersionHistory() {
        return this.versionService.getVersionHistory();
    }
    getServerFeatures() {
        return this.service.getFeatures();
    }
    getServerConfig() {
        return this.service.getSystemConfig();
    }
    getServerStatistics() {
        return this.service.getStatistics();
    }
    getSupportedMediaTypes() {
        return this.service.getSupportedMediaTypes();
    }
    getServerLicense() {
        return this.service.getLicense();
    }
    setServerLicense(license) {
        return this.service.setLicense(license);
    }
    deleteServerLicense() {
        return this.service.deleteLicense();
    }
    getVersionCheck() {
        return this.systemMetadataService.getVersionCheckState();
    }
};
__decorate([
    Get('about'),
    Authenticated({ permission: Permission.ServerAbout }),
    Endpoint({
        summary: 'Get server information',
        description: 'Retrieve a list of information about the server.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerAboutResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getAboutInfo", null);
__decorate([
    Get('apk-links'),
    Authenticated({ permission: Permission.ServerApkLinks }),
    Endpoint({
        summary: 'Get APK links',
        description: 'Retrieve links to the APKs for the current server version.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerApkLinksDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ServerApkLinksDto)
], ServerController.prototype, "getApkLinks", null);
__decorate([
    Get('storage'),
    Authenticated({ permission: Permission.ServerStorage }),
    Endpoint({
        summary: 'Get storage',
        description: 'Retrieve the current storage utilization information of the server.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerStorageResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getStorage", null);
__decorate([
    Get('ping'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Ping',
        description: 'Pong',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerPingResponse }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ServerPingResponse)
], ServerController.prototype, "pingServer", null);
__decorate([
    Get('version'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Get server version',
        description: 'Retrieve the current server version in semantic versioning (semver) format.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerVersionResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ServerVersionResponseDto)
], ServerController.prototype, "getServerVersion", null);
__decorate([
    Get('version-history'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Get version history',
        description: 'Retrieve a list of past versions the server has been on.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.ServerVersionHistoryResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getVersionHistory", null);
__decorate([
    Get('features'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Get features',
        description: 'Retrieve available features supported by this server.',
        history: new HistoryBuilder()
            .added('v1')
            .beta('v1')
            .stable('v2')
            .deprecated('v3.2.0', { replacementId: 'getPublicConfig' }),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerFeaturesDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getServerFeatures", null);
__decorate([
    Get('config'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Get config',
        description: 'Retrieve the current server configuration.',
        history: new HistoryBuilder()
            .added('v1')
            .beta('v1')
            .stable('v2')
            .deprecated('v3.2.0', { replacementId: 'getPublicConfig' }),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getServerConfig", null);
__decorate([
    Get('statistics'),
    Authenticated({ permission: Permission.ServerStatistics, admin: true }),
    Endpoint({
        summary: 'Get statistics',
        description: 'Retrieve statistics about the entire Immich instance such as asset counts.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerStatsResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getServerStatistics", null);
__decorate([
    Get('media-types'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Get supported media types',
        description: 'Retrieve all media types supported by the server.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerMediaTypesResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ServerMediaTypesResponseDto)
], ServerController.prototype, "getSupportedMediaTypes", null);
__decorate([
    Get('license'),
    Authenticated({ permission: Permission.ServerLicenseRead, admin: true }),
    ApiNotFoundResponse(),
    Endpoint({
        summary: 'Get product key',
        description: 'Retrieve information about whether the server currently has a product key registered.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.LicenseResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getServerLicense", null);
__decorate([
    Put('license'),
    Authenticated({ permission: Permission.ServerLicenseUpdate, admin: true }),
    Endpoint({
        summary: 'Set server product key',
        description: 'Validate and set the server product key if successful.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.LicenseResponseDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LicenseKeyDto]),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "setServerLicense", null);
__decorate([
    Delete('license'),
    Authenticated({ permission: Permission.ServerLicenseDelete, admin: true }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete server product key',
        description: 'Delete the currently set server product key.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "deleteServerLicense", null);
__decorate([
    Get('version-check'),
    Authenticated({ permission: Permission.ServerVersionCheck }),
    Endpoint({
        summary: 'Get version check status',
        description: 'Retrieve information about the last time the version check ran.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_3.VersionCheckStateResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "getVersionCheck", null);
ServerController = __decorate([
    ApiTags(ApiTag.Server),
    Controller('server'),
    __metadata("design:paramtypes", [ServerService,
        SystemMetadataService,
        VersionService])
], ServerController);
export { ServerController };
//# sourceMappingURL=server.controller.js.map
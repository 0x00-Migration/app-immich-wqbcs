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
import * as openapi_import_1 from "../dtos/system-metadata.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AdminOnboardingUpdateDto, } from "../dtos/system-metadata.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { SystemMetadataService } from "../services/system-metadata.service.js";
let SystemMetadataController = class SystemMetadataController {
    service;
    constructor(service) {
        this.service = service;
    }
    getAdminOnboarding() {
        return this.service.getAdminOnboarding();
    }
    updateAdminOnboarding(dto) {
        return this.service.updateAdminOnboarding(dto);
    }
    getReverseGeocodingState() {
        return this.service.getReverseGeocodingState();
    }
    getVersionCheckState() {
        return this.service.getVersionCheckState();
    }
};
__decorate([
    Get('admin-onboarding'),
    Authenticated({ permission: Permission.SystemMetadataRead, admin: true }),
    Endpoint({
        summary: 'Retrieve admin onboarding',
        description: 'Retrieve the current admin onboarding status.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AdminOnboardingUpdateDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SystemMetadataController.prototype, "getAdminOnboarding", null);
__decorate([
    Post('admin-onboarding'),
    Authenticated({ permission: Permission.SystemMetadataUpdate, admin: true }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Update admin onboarding',
        description: 'Update the admin onboarding status.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AdminOnboardingUpdateDto]),
    __metadata("design:returntype", Promise)
], SystemMetadataController.prototype, "updateAdminOnboarding", null);
__decorate([
    Get('reverse-geocoding-state'),
    Authenticated({ permission: Permission.SystemMetadataRead, admin: true }),
    Endpoint({
        summary: 'Retrieve reverse geocoding state',
        description: 'Retrieve the current state of the reverse geocoding import.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ReverseGeocodingStateResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SystemMetadataController.prototype, "getReverseGeocodingState", null);
__decorate([
    Get('version-check-state'),
    Authenticated({ permission: Permission.SystemMetadataRead, admin: true }),
    Endpoint({
        summary: 'Retrieve version check state',
        description: 'Retrieve the current state of the version check process.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.VersionCheckStateResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SystemMetadataController.prototype, "getVersionCheckState", null);
SystemMetadataController = __decorate([
    ApiTags(ApiTag.SystemMetadata),
    Controller('system-metadata'),
    __metadata("design:paramtypes", [SystemMetadataService])
], SystemMetadataController);
export { SystemMetadataController };
//# sourceMappingURL=system-metadata.controller.js.map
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
import * as openapi_import_1 from "../dtos/config.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AdminConfigDto, ConfigTemplateStorageOptionDto } from "../dtos/config.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { StorageTemplateService } from "../services/storage-template.service.js";
import { SystemConfigService } from "../services/system-config.service.js";
let SystemConfigController = class SystemConfigController {
    service;
    storageTemplateService;
    constructor(service, storageTemplateService) {
        this.service = service;
        this.storageTemplateService = storageTemplateService;
    }
    getConfig() {
        return this.service.getAdminConfig();
    }
    getConfigDefaults() {
        return this.service.getAdminConfigDefaults();
    }
    updateConfig(dto) {
        return this.service.updateAdminConfig(dto);
    }
    getStorageTemplateOptions() {
        return this.storageTemplateService.getStorageTemplateOptions();
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.SystemConfigRead, admin: true }),
    Endpoint({
        summary: 'Get system configuration',
        description: 'Retrieve the current system configuration.',
        history: new HistoryBuilder()
            .added('v1')
            .beta('v1')
            .stable('v2')
            .deprecated('v3.2.0', { replacementId: 'getAdminConfig' }),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AdminConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SystemConfigController.prototype, "getConfig", null);
__decorate([
    Get('defaults'),
    Authenticated({ permission: Permission.SystemConfigRead, admin: true }),
    Endpoint({
        summary: 'Get system configuration defaults',
        description: 'Retrieve the default values for the system configuration.',
        history: new HistoryBuilder()
            .added('v1')
            .beta('v1')
            .stable('v2')
            .deprecated('v3.2.0', { replacementId: 'getAdminConfigDefaults' }),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AdminConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", AdminConfigDto)
], SystemConfigController.prototype, "getConfigDefaults", null);
__decorate([
    Put(),
    Authenticated({ permission: Permission.SystemConfigUpdate, admin: true }),
    Endpoint({
        summary: 'Update system configuration',
        description: 'Update the system configuration with a new system configuration.',
        history: new HistoryBuilder()
            .added('v1')
            .beta('v1')
            .stable('v2')
            .deprecated('v3.2.0', { replacementId: 'updateAdminConfig' }),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AdminConfigDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AdminConfigDto]),
    __metadata("design:returntype", Promise)
], SystemConfigController.prototype, "updateConfig", null);
__decorate([
    Get('storage-template-options'),
    Authenticated({ permission: Permission.SystemConfigRead, admin: true }),
    Endpoint({
        summary: 'Get storage template options',
        description: 'Retrieve exemplary storage template options.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ConfigTemplateStorageOptionDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ConfigTemplateStorageOptionDto)
], SystemConfigController.prototype, "getStorageTemplateOptions", null);
SystemConfigController = __decorate([
    ApiTags(ApiTag.SystemConfig),
    Controller('system-config'),
    __metadata("design:paramtypes", [SystemConfigService,
        StorageTemplateService])
], SystemConfigController);
export { SystemConfigController };
//# sourceMappingURL=system-config.controller.js.map
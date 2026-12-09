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
import { AdminConfigDto } from "../dtos/config.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { SystemConfigService } from "../services/system-config.service.js";
let ConfigAdminController = class ConfigAdminController {
    service;
    constructor(service) {
        this.service = service;
    }
    getAdminConfig() {
        return this.service.getAdminConfig();
    }
    getAdminConfigDefaults() {
        return this.service.getAdminConfigDefaults();
    }
    updateAdminConfig(dto) {
        return this.service.updateAdminConfig(dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.AdminConfigRead, admin: true }),
    Endpoint({
        summary: 'Get the admin configuration',
        description: 'Retrieve admin configuration.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AdminConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ConfigAdminController.prototype, "getAdminConfig", null);
__decorate([
    Get('defaults'),
    Authenticated({ permission: Permission.AdminConfigRead, admin: true }),
    Endpoint({
        summary: 'Get the system configuration defaults',
        description: 'Retrieve the default value of every system configuration property.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AdminConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", AdminConfigDto)
], ConfigAdminController.prototype, "getAdminConfigDefaults", null);
__decorate([
    Put(),
    Authenticated({ permission: Permission.AdminConfigUpdate, admin: true }),
    Endpoint({
        summary: 'Update the system configuration',
        description: 'Update the system configuration with a new system configuration.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AdminConfigDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AdminConfigDto]),
    __metadata("design:returntype", Promise)
], ConfigAdminController.prototype, "updateAdminConfig", null);
ConfigAdminController = __decorate([
    ApiTags(ApiTag.ConfigAdmin),
    Controller('admin/config'),
    __metadata("design:paramtypes", [SystemConfigService])
], ConfigAdminController);
export { ConfigAdminController };
//# sourceMappingURL=config-admin.controller.js.map
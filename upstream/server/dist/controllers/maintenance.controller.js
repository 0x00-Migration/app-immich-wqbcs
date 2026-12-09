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
import * as openapi_import_1 from "../dtos/maintenance.dto.js";
import * as openapi from "@nestjs/swagger";
import { BadRequestException, Body, Controller, Get, Post, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { MaintenanceAuthDto, MaintenanceLoginDto, MaintenanceStatusResponseDto, SetMaintenanceModeDto, } from "../dtos/maintenance.dto.js";
import { ApiTag, ImmichCookie, MaintenanceAction, Permission } from "../enum.js";
import { Auth, Authenticated, GetLoginDetails } from "../middleware/auth.guard.js";
import { MaintenanceService } from "../services/maintenance.service.js";
import { respondWithCookie } from "../utils/response.js";
let MaintenanceController = class MaintenanceController {
    service;
    constructor(service) {
        this.service = service;
    }
    getMaintenanceStatus() {
        return this.service.getMaintenanceStatus();
    }
    detectPriorInstall() {
        return this.service.detectPriorInstall();
    }
    maintenanceLogin(_dto) {
        throw new BadRequestException('Not in maintenance mode');
    }
    async setMaintenanceMode(auth, dto, loginDetails, res) {
        if (dto.action === MaintenanceAction.End) {
            return;
        }
        const { jwt } = await this.service.startMaintenance(dto, auth.user.name);
        return respondWithCookie(res, undefined, {
            isSecure: loginDetails.isSecure,
            values: [{ key: ImmichCookie.MaintenanceToken, value: jwt }],
        });
    }
};
__decorate([
    Get('status'),
    Endpoint({
        summary: 'Get maintenance mode status',
        description: 'Fetch information about the currently running maintenance action.',
        history: new HistoryBuilder().added('v2.5.0').alpha('v2.5.0'),
    }),
    Authenticated({ public: true }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.MaintenanceStatusResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", MaintenanceStatusResponseDto)
], MaintenanceController.prototype, "getMaintenanceStatus", null);
__decorate([
    Get('detect-install'),
    Endpoint({
        summary: 'Detect existing install',
        description: 'Collect integrity checks and other heuristics about local data.',
        history: new HistoryBuilder().added('v2.5.0').alpha('v2.5.0'),
    }),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.MaintenanceDetectInstallResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MaintenanceController.prototype, "detectPriorInstall", null);
__decorate([
    Post('login'),
    Endpoint({
        summary: 'Log into maintenance mode',
        description: 'Login with maintenance token or cookie to receive current information and perform further actions.',
        history: new HistoryBuilder().added('v2.3.0').alpha('v2.3.0'),
    }),
    Authenticated({ public: true }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.MaintenanceAuthDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [MaintenanceLoginDto]),
    __metadata("design:returntype", MaintenanceAuthDto)
], MaintenanceController.prototype, "maintenanceLogin", null);
__decorate([
    Post(),
    Endpoint({
        summary: 'Set maintenance mode',
        description: 'Put Immich into or take it out of maintenance mode',
        history: new HistoryBuilder().added('v2.3.0').alpha('v2.3.0'),
    }),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, Auth()),
    __param(1, Body()),
    __param(2, GetLoginDetails()),
    __param(3, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SetMaintenanceModeDto, Object, Object]),
    __metadata("design:returntype", Promise)
], MaintenanceController.prototype, "setMaintenanceMode", null);
MaintenanceController = __decorate([
    ApiTags(ApiTag.Maintenance),
    Controller('admin/maintenance'),
    __metadata("design:paramtypes", [MaintenanceService])
], MaintenanceController);
export { MaintenanceController };
//# sourceMappingURL=maintenance.controller.js.map
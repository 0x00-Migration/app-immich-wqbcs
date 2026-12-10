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
import * as openapi_import_2 from "../dtos/database-backup.dto.js";
import * as openapi_import_3 from "../dtos/maintenance.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, Next, Param, Post, Req, Res, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DatabaseBackupDeleteDto } from "../dtos/database-backup.dto.js";
import { MaintenanceLoginDto, SetMaintenanceModeDto, } from "../dtos/maintenance.dto.js";
import { ServerConfigDto, ServerPingResponse, ServerVersionResponseDto } from "../dtos/server.dto.js";
import { ImmichCookie } from "../enum.js";
import { MaintenanceRoute } from "./maintenance-auth.guard.js";
import { MaintenanceWorkerService } from "./maintenance-worker.service.js";
import { GetLoginDetails } from "../middleware/auth.guard.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { DatabaseBackupService } from "../services/database-backup.service.js";
import { sendFile } from "../utils/file.js";
import { respondWithCookie } from "../utils/response.js";
import { FilenameParamDto } from "../validation.js";
let MaintenanceWorkerController = class MaintenanceWorkerController {
    logger;
    service;
    databaseBackupService;
    constructor(logger, service, databaseBackupService) {
        this.logger = logger;
        this.service = service;
        this.databaseBackupService = databaseBackupService;
    }
    getServerConfig() {
        return this.service.getSystemConfig();
    }
    pingServer() {
        return this.service.ping();
    }
    getServerVersion() {
        return this.service.getVersion();
    }
    listDatabaseBackups() {
        return this.databaseBackupService.listBackups();
    }
    async downloadDatabaseBackup({ filename }, res, next) {
        await sendFile(res, next, () => this.databaseBackupService.downloadBackup(filename), this.logger);
    }
    async deleteDatabaseBackup(dto) {
        return this.databaseBackupService.deleteBackup(dto.backups);
    }
    uploadDatabaseBackup(file) {
        return this.databaseBackupService.uploadBackup(file);
    }
    maintenanceStatus(request) {
        return this.service.status(request.cookies[ImmichCookie.MaintenanceToken]);
    }
    detectPriorInstall() {
        return this.service.detectPriorInstall();
    }
    async maintenanceLogin(request, dto, loginDetails, res) {
        const token = dto.token ?? request.cookies[ImmichCookie.MaintenanceToken];
        const auth = await this.service.login(token);
        return respondWithCookie(res, auth, {
            isSecure: loginDetails.isSecure,
            values: [{ key: ImmichCookie.MaintenanceToken, value: token }],
        });
    }
    setMaintenanceMode(dto) {
        void this.service.setAction(dto);
    }
};
__decorate([
    openapi.ApiOperation({ summary: "{@link _ServerController.getServerConfig }" }),
    Get('server/config'),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ServerConfigDto)
], MaintenanceWorkerController.prototype, "getServerConfig", null);
__decorate([
    Get('server/ping'),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerPingResponse }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ServerPingResponse)
], MaintenanceWorkerController.prototype, "pingServer", null);
__decorate([
    Get('server/version'),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ServerVersionResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ServerVersionResponseDto)
], MaintenanceWorkerController.prototype, "getServerVersion", null);
__decorate([
    openapi.ApiOperation({ summary: "{@link _DatabaseBackupController.listDatabaseBackups}" }),
    Get('admin/database-backups'),
    MaintenanceRoute(),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.DatabaseBackupListResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MaintenanceWorkerController.prototype, "listDatabaseBackups", null);
__decorate([
    openapi.ApiOperation({ summary: "{@link _DatabaseBackupController.downloadDatabaseBackup}" }),
    Get('admin/database-backups/:filename'),
    MaintenanceRoute(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param()),
    __param(1, Res()),
    __param(2, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FilenameParamDto, Object, Function]),
    __metadata("design:returntype", Promise)
], MaintenanceWorkerController.prototype, "downloadDatabaseBackup", null);
__decorate([
    openapi.ApiOperation({ summary: "{@link _DatabaseBackupController.deleteDatabaseBackup}" }),
    Delete('admin/database-backups'),
    MaintenanceRoute(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [DatabaseBackupDeleteDto]),
    __metadata("design:returntype", Promise)
], MaintenanceWorkerController.prototype, "deleteDatabaseBackup", null);
__decorate([
    openapi.ApiOperation({ summary: "{@link _DatabaseBackupController.uploadDatabaseBackup}" }),
    Post('admin/database-backups/upload'),
    MaintenanceRoute(),
    UseInterceptors(FileInterceptor('file')),
    openapi.ApiResponse({ status: 201 }),
    __param(0, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MaintenanceWorkerController.prototype, "uploadDatabaseBackup", null);
__decorate([
    Get('admin/maintenance/status'),
    openapi.ApiResponse({ status: 200, type: openapi_import_3.MaintenanceStatusResponseDto }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MaintenanceWorkerController.prototype, "maintenanceStatus", null);
__decorate([
    Get('admin/maintenance/detect-install'),
    openapi.ApiResponse({ status: 200, type: openapi_import_3.MaintenanceDetectInstallResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MaintenanceWorkerController.prototype, "detectPriorInstall", null);
__decorate([
    Post('admin/maintenance/login'),
    openapi.ApiResponse({ status: 201, type: openapi_import_3.MaintenanceAuthDto }),
    __param(0, Req()),
    __param(1, Body()),
    __param(2, GetLoginDetails()),
    __param(3, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MaintenanceLoginDto, Object, Object]),
    __metadata("design:returntype", Promise)
], MaintenanceWorkerController.prototype, "maintenanceLogin", null);
__decorate([
    Post('admin/maintenance'),
    MaintenanceRoute(),
    openapi.ApiResponse({ status: 201 }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SetMaintenanceModeDto]),
    __metadata("design:returntype", void 0)
], MaintenanceWorkerController.prototype, "setMaintenanceMode", null);
MaintenanceWorkerController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [LoggingRepository,
        MaintenanceWorkerService,
        DatabaseBackupService])
], MaintenanceWorkerController);
export { MaintenanceWorkerController };
//# sourceMappingURL=maintenance-worker.controller.js.map
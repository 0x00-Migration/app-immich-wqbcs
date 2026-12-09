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
import * as openapi_import_1 from "../dtos/database-backup.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, Next, Param, Post, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { DatabaseBackupDeleteDto, DatabaseBackupUploadDto, } from "../dtos/database-backup.dto.js";
import { ApiTag, ImmichCookie, Permission } from "../enum.js";
import { Authenticated, FileResponse, GetLoginDetails } from "../middleware/auth.guard.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { DatabaseBackupService } from "../services/database-backup.service.js";
import { MaintenanceService } from "../services/maintenance.service.js";
import { sendFile } from "../utils/file.js";
import { respondWithCookie } from "../utils/response.js";
import { FilenameParamDto } from "../validation.js";
let DatabaseBackupController = class DatabaseBackupController {
    logger;
    service;
    maintenanceService;
    constructor(logger, service, maintenanceService) {
        this.logger = logger;
        this.service = service;
        this.maintenanceService = maintenanceService;
    }
    listDatabaseBackups() {
        return this.service.listBackups();
    }
    async downloadDatabaseBackup({ filename }, res, next) {
        await sendFile(res, next, () => this.service.downloadBackup(filename), this.logger);
    }
    async deleteDatabaseBackup(dto) {
        return this.service.deleteBackup(dto.backups);
    }
    async startDatabaseRestoreFlow(loginDetails, res) {
        const { jwt } = await this.maintenanceService.startRestoreFlow();
        return respondWithCookie(res, undefined, {
            isSecure: loginDetails.isSecure,
            values: [{ key: ImmichCookie.MaintenanceToken, value: jwt }],
        });
    }
    uploadDatabaseBackup(file) {
        return this.service.uploadBackup(file);
    }
};
__decorate([
    Get(),
    Endpoint({
        summary: 'List database backups',
        description: 'Get the list of the successful and failed backups',
        history: new HistoryBuilder().added('v2.5.0').alpha('v2.5.0'),
    }),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.DatabaseBackupListResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DatabaseBackupController.prototype, "listDatabaseBackups", null);
__decorate([
    Get(':filename'),
    FileResponse(),
    Endpoint({
        summary: 'Download database backup',
        description: 'Downloads the database backup file',
        history: new HistoryBuilder().added('v2.5.0').alpha('v2.5.0'),
    }),
    Authenticated({ permission: Permission.BackupDownload, admin: true }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param()),
    __param(1, Res()),
    __param(2, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FilenameParamDto, Object, Function]),
    __metadata("design:returntype", Promise)
], DatabaseBackupController.prototype, "downloadDatabaseBackup", null);
__decorate([
    Delete(),
    Endpoint({
        summary: 'Delete database backup',
        description: 'Delete a backup by its filename',
        history: new HistoryBuilder().added('v2.5.0').alpha('v2.5.0'),
    }),
    Authenticated({ permission: Permission.BackupDelete, admin: true }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [DatabaseBackupDeleteDto]),
    __metadata("design:returntype", Promise)
], DatabaseBackupController.prototype, "deleteDatabaseBackup", null);
__decorate([
    Post('start-restore'),
    Endpoint({
        summary: 'Start database backup restore flow',
        description: 'Put Immich into maintenance mode to restore a backup (Immich must not be configured)',
        history: new HistoryBuilder().added('v2.5.0').alpha('v2.5.0'),
    }),
    Authenticated({ public: true, setup: true }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, GetLoginDetails()),
    __param(1, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DatabaseBackupController.prototype, "startDatabaseRestoreFlow", null);
__decorate([
    Post('upload'),
    Authenticated({ permission: Permission.BackupUpload, admin: true }),
    ApiConsumes('multipart/form-data'),
    ApiBody({ description: 'Backup Upload', type: DatabaseBackupUploadDto }),
    Endpoint({
        summary: 'Upload database backup',
        description: 'Uploads .sql/.sql.gz file to restore backup from',
        history: new HistoryBuilder().added('v2.5.0').alpha('v2.5.0'),
    }),
    UseInterceptors(FileInterceptor('file')),
    openapi.ApiResponse({ status: 201 }),
    __param(0, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DatabaseBackupController.prototype, "uploadDatabaseBackup", null);
DatabaseBackupController = __decorate([
    ApiTags(ApiTag.DatabaseBackups),
    Controller('admin/database-backups'),
    __metadata("design:paramtypes", [LoggingRepository,
        DatabaseBackupService,
        MaintenanceService])
], DatabaseBackupController);
export { DatabaseBackupController };
//# sourceMappingURL=database-backup.controller.js.map
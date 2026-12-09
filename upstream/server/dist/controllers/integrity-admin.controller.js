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
import * as openapi_import_1 from "../dtos/integrity.dto.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Delete, Get, HttpCode, HttpStatus, Next, Param, Query, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { IntegrityGetReportDto, IntegrityReportTypeParamDto, } from "../dtos/integrity.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated, FileResponse } from "../middleware/auth.guard.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { IntegrityService } from "../services/integrity.service.js";
import { sendFile } from "../utils/file.js";
import { UUIDv7ParamDto } from "../validation.js";
let IntegrityAdminController = class IntegrityAdminController {
    logger;
    service;
    constructor(logger, service) {
        this.logger = logger;
        this.service = service;
    }
    getIntegrityReportSummary() {
        return this.service.getIntegrityReportSummary();
    }
    getIntegrityReport(dto) {
        return this.service.getIntegrityReport(dto);
    }
    async getIntegrityReportFile({ id }, res, next) {
        await sendFile(res, next, () => this.service.getIntegrityReportFile(id), this.logger);
    }
    async deleteIntegrityReport(auth, { id }) {
        await this.service.deleteIntegrityReport(auth.user.id, id);
    }
    getIntegrityReportCsv({ type }, res) {
        res.header({
            'Content-Type': 'text/csv',
            'Cache-Control': 'private, no-cache, no-transform',
            'Content-Disposition': `attachment; filename="${encodeURIComponent(`${Date.now()}-${type}.csv`)}"`,
        });
        this.service.getIntegrityReportCsv(type).pipe(res);
    }
};
__decorate([
    Get('summary'),
    Endpoint({
        summary: 'Get integrity report summary',
        description: 'Get a count of the items flagged in each integrity report',
        history: new HistoryBuilder().added('v3.0.0').alpha('v3.0.0'),
    }),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.IntegrityReportSummaryResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], IntegrityAdminController.prototype, "getIntegrityReportSummary", null);
__decorate([
    Get('report'),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Get integrity report by type',
        description: 'Get all flagged items by integrity report type',
        history: new HistoryBuilder().added('v3.0.0').alpha('v3.0.0'),
    }),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.IntegrityReportResponseDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IntegrityGetReportDto]),
    __metadata("design:returntype", Promise)
], IntegrityAdminController.prototype, "getIntegrityReport", null);
__decorate([
    Get('report/:id/file'),
    Endpoint({
        summary: 'Download flagged file',
        description: 'Download the untracked/broken file if one exists',
        history: new HistoryBuilder().added('v3.0.0').alpha('v3.0.0'),
    }),
    FileResponse(),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param()),
    __param(1, Res()),
    __param(2, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDv7ParamDto, Object, Function]),
    __metadata("design:returntype", Promise)
], IntegrityAdminController.prototype, "getIntegrityReportFile", null);
__decorate([
    Delete('report/:id'),
    Endpoint({
        summary: 'Delete integrity report item',
        description: 'Delete a given report item and perform corresponding deletion (e.g. trash asset, delete file)',
        history: new HistoryBuilder().added('v3.0.0').alpha('v3.0.0'),
    }),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDv7ParamDto]),
    __metadata("design:returntype", Promise)
], IntegrityAdminController.prototype, "deleteIntegrityReport", null);
__decorate([
    Get('report/:type/csv'),
    Endpoint({
        summary: 'Export integrity report by type as CSV',
        description: 'Get all integrity report entries for a given type as a CSV',
        history: new HistoryBuilder().added('v3.0.0').alpha('v3.0.0'),
    }),
    FileResponse(),
    Authenticated({ permission: Permission.Maintenance, admin: true }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param()),
    __param(1, Res()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IntegrityReportTypeParamDto, Object]),
    __metadata("design:returntype", void 0)
], IntegrityAdminController.prototype, "getIntegrityReportCsv", null);
IntegrityAdminController = __decorate([
    ApiTags(ApiTag.Maintenance),
    Controller('admin/integrity'),
    __metadata("design:paramtypes", [LoggingRepository,
        IntegrityService])
], IntegrityAdminController);
export { IntegrityAdminController };
//# sourceMappingURL=integrity-admin.controller.js.map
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
import * as openapi_import_1 from "../dtos/download.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { DownloadArchiveDto, DownloadInfoDto } from "../dtos/download.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated, FileResponse } from "../middleware/auth.guard.js";
import { DownloadService } from "../services/download.service.js";
import { asStreamableFile } from "../utils/file.js";
let DownloadController = class DownloadController {
    service;
    constructor(service) {
        this.service = service;
    }
    getDownloadInfo(auth, dto) {
        return this.service.getDownloadInfo(auth, dto);
    }
    downloadArchive(auth, dto) {
        return this.service.downloadArchive(auth, dto).then(asStreamableFile);
    }
};
__decorate([
    Post('info'),
    Authenticated({ permission: Permission.AssetDownload, sharedLink: true }),
    Endpoint({
        summary: 'Retrieve download information',
        description: 'Retrieve information about how to request a download for the specified assets or album. The response includes groups of assets that can be downloaded together.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.DownloadResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, DownloadInfoDto]),
    __metadata("design:returntype", Promise)
], DownloadController.prototype, "getDownloadInfo", null);
__decorate([
    Post('archive'),
    Authenticated({ permission: Permission.AssetDownload, sharedLink: true }),
    FileResponse(),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Download asset archive',
        description: 'Download a ZIP archive containing the specified assets. The assets must have been previously requested via the "getDownloadInfo" endpoint.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, DownloadArchiveDto]),
    __metadata("design:returntype", Promise)
], DownloadController.prototype, "downloadArchive", null);
DownloadController = __decorate([
    ApiTags(ApiTag.Download),
    Controller('download'),
    __metadata("design:paramtypes", [DownloadService])
], DownloadController);
export { DownloadController };
//# sourceMappingURL=download.controller.js.map
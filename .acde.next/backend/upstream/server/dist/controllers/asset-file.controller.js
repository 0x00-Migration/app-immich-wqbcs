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
import * as openapi_import_1 from "../dtos/asset-file.dto.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Delete, Get, HttpCode, HttpStatus, Next, Param, Query, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AssetFileSearchDto } from "../dtos/asset-file.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated, FileResponse } from "../middleware/auth.guard.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AssetFileService } from "../services/asset-file.service.js";
import { sendFile } from "../utils/file.js";
import { UUIDParamDto } from "../validation.js";
let AssetFilesController = class AssetFilesController {
    service;
    logger;
    constructor(service, logger) {
        this.service = service;
        this.logger = logger;
    }
    searchAssetFiles(auth, dto) {
        return this.service.search(auth, dto);
    }
    getAssetFile(auth, { id }) {
        return this.service.get(auth, id);
    }
    deleteAssetFile(auth, { id }) {
        return this.service.delete(auth, id);
    }
    async downloadAssetFile(auth, { id }, res, next) {
        await sendFile(res, next, () => this.service.download(auth, id), this.logger);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.AssetFileRead }),
    Endpoint({
        summary: 'Search asset files',
        description: 'Returns all matching asset files.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.AssetFileResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetFileSearchDto]),
    __metadata("design:returntype", Promise)
], AssetFilesController.prototype, "searchAssetFiles", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.AssetFileRead }),
    Endpoint({
        summary: 'Retrieve an asset file',
        description: 'Returns metadata about a specific asset file.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AssetFileResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AssetFilesController.prototype, "getAssetFile", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.AssetFileDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete an asset file',
        description: 'Delete a file and remove it from the database.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], AssetFilesController.prototype, "deleteAssetFile", null);
__decorate([
    Get(':id/download'),
    FileResponse(),
    Authenticated({ permission: Permission.AssetFileDownload }),
    Endpoint({
        summary: 'Download an asset file',
        description: 'Serve the contents of a specific asset file.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Res()),
    __param(3, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto, Object, Function]),
    __metadata("design:returntype", Promise)
], AssetFilesController.prototype, "downloadAssetFile", null);
AssetFilesController = __decorate([
    ApiTags(ApiTag.AssetFiles),
    Controller('asset-files'),
    __metadata("design:paramtypes", [AssetFileService,
        LoggingRepository])
], AssetFilesController);
export { AssetFilesController };
//# sourceMappingURL=asset-file.controller.js.map
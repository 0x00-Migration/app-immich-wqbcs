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
import * as openapi_import_1 from "../dtos/asset-media-response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Get, HttpCode, HttpStatus, Next, Param, ParseFilePipe, Post, Query, Req, Res, UploadedFiles, UseInterceptors, } from '@nestjs/common';
import { ApiBody, ApiConsumes, ApiHeader, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AssetMediaResponseDto, AssetMediaStatus, } from "../dtos/asset-media-response.dto.js";
import { AssetBulkUploadCheckDto, AssetMediaCreateDto, AssetMediaOptionsDto, AssetMediaSize, } from "../dtos/asset-media.dto.js";
import { AssetDownloadOriginalDto } from "../dtos/asset.dto.js";
import { ApiTag, ImmichHeader, Permission, RouteKey } from "../enum.js";
import { AssetUploadInterceptor } from "../middleware/asset-upload.interceptor.js";
import { Auth, Authenticated, FileResponse } from "../middleware/auth.guard.js";
import { FileUploadInterceptor, getFiles } from "../middleware/file-upload.interceptor.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AssetMediaService } from "../services/asset-media.service.js";
import { ImmichFileResponse, sendFile } from "../utils/file.js";
import { FileNotEmptyValidator, UUIDParamDto } from "../validation.js";
let AssetMediaController = class AssetMediaController {
    logger;
    service;
    constructor(logger, service) {
        this.logger = logger;
        this.service = service;
    }
    async uploadAsset(auth, files, dto, res) {
        const { file, sidecarFile } = getFiles(files);
        const responseDto = await this.service.uploadAsset(auth, dto, file, sidecarFile);
        if (responseDto.status === AssetMediaStatus.DUPLICATE) {
            res.status(HttpStatus.OK);
        }
        return responseDto;
    }
    async downloadAsset(auth, { id }, dto, res, next) {
        await sendFile(res, next, () => this.service.downloadOriginal(auth, id, dto), this.logger);
    }
    async viewAsset(auth, { id }, dto, req, res, next) {
        if (dto.size === AssetMediaSize.Original) {
            this.logger.deprecate('Calling the thumbnail endpoint with size=original is deprecated. Use the :id/original endpoint instead');
            const [_, reqSearch] = req.url.split('?', 2);
            const redirSearchParams = new URLSearchParams(reqSearch);
            redirSearchParams.delete('size');
            return res.redirect('original?' + redirSearchParams.toString());
        }
        const viewThumbnailRes = await this.service.viewThumbnail(auth, id, dto);
        if (viewThumbnailRes instanceof ImmichFileResponse) {
            await sendFile(res, next, () => Promise.resolve(viewThumbnailRes), this.logger);
        }
        else {
            const { targetSize } = viewThumbnailRes;
            const [reqPath, reqSearch] = req.url.split('?', 2);
            let redirPath;
            const redirSearchParams = new URLSearchParams(reqSearch);
            if (targetSize === 'original') {
                redirPath = 'original';
                redirSearchParams.delete('size');
            }
            else if (Object.values(AssetMediaSize).includes(targetSize)) {
                redirPath = reqPath;
                redirSearchParams.set('size', targetSize);
            }
            else {
                throw new Error('Invalid targetSize: ' + targetSize);
            }
            const finalRedirPath = redirPath + '?' + redirSearchParams.toString();
            return res.redirect(finalRedirPath);
        }
    }
    async playAssetVideo(auth, { id }, res, next) {
        await sendFile(res, next, () => this.service.playbackVideo(auth, id), this.logger);
    }
    checkBulkUpload(auth, dto) {
        return this.service.bulkUploadCheck(auth, dto);
    }
};
__decorate([
    Post(),
    Authenticated({ permission: Permission.AssetUpload, sharedLink: true }),
    UseInterceptors(AssetUploadInterceptor, FileUploadInterceptor),
    ApiConsumes('multipart/form-data'),
    ApiHeader({
        name: ImmichHeader.Checksum,
        description: 'sha1 checksum that can be used for duplicate detection before the file is uploaded',
        required: false,
    }),
    ApiBody({ description: 'Asset Upload Information', type: AssetMediaCreateDto }),
    ApiResponse({
        status: 200,
        description: 'Asset is a duplicate',
        type: AssetMediaResponseDto,
    }),
    ApiResponse({
        status: 201,
        description: 'Asset uploaded successfully',
        type: AssetMediaResponseDto,
    }),
    Endpoint({
        summary: 'Upload asset',
        description: 'Uploads a new asset to the server.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    __param(0, Auth()),
    __param(1, UploadedFiles(new ParseFilePipe({ validators: [new FileNotEmptyValidator(['assetData'])] }))),
    __param(2, Body()),
    __param(3, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, AssetMediaCreateDto, Object]),
    __metadata("design:returntype", Promise)
], AssetMediaController.prototype, "uploadAsset", null);
__decorate([
    Get(':id/original'),
    FileResponse(),
    Authenticated({ permission: Permission.AssetDownload, sharedLink: true }),
    Endpoint({
        summary: 'Download original asset',
        description: 'Downloads the original file of the specified asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Query()),
    __param(3, Res()),
    __param(4, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetDownloadOriginalDto, Object, Function]),
    __metadata("design:returntype", Promise)
], AssetMediaController.prototype, "downloadAsset", null);
__decorate([
    Get(':id/thumbnail'),
    FileResponse(),
    Authenticated({ permission: Permission.AssetView, sharedLink: true }),
    Endpoint({
        summary: 'View asset thumbnail',
        description: 'Retrieve the thumbnail image for the specified asset. Viewing the fullsize thumbnail might redirect to downloadAsset, which requires a different permission.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Query()),
    __param(3, Req()),
    __param(4, Res()),
    __param(5, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetMediaOptionsDto, Object, Object, Function]),
    __metadata("design:returntype", Promise)
], AssetMediaController.prototype, "viewAsset", null);
__decorate([
    Get(':id/video/playback'),
    FileResponse(),
    Authenticated({ permission: Permission.AssetView, sharedLink: true }),
    Endpoint({
        summary: 'Play asset video',
        description: 'Streams the video file for the specified asset. This endpoint also supports byte range requests.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Res()),
    __param(3, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto, Object, Function]),
    __metadata("design:returntype", Promise)
], AssetMediaController.prototype, "playAssetVideo", null);
__decorate([
    Post('bulk-upload-check'),
    Authenticated({ permission: Permission.AssetUpload }),
    Endpoint({
        summary: 'Check bulk upload',
        description: 'Determine which assets have already been uploaded to the server based on their SHA1 checksums.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.AssetBulkUploadCheckResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetBulkUploadCheckDto]),
    __metadata("design:returntype", Promise)
], AssetMediaController.prototype, "checkBulkUpload", null);
AssetMediaController = __decorate([
    ApiTags(ApiTag.Assets),
    Controller(RouteKey.Asset),
    __metadata("design:paramtypes", [LoggingRepository,
        AssetMediaService])
], AssetMediaController);
export { AssetMediaController };
//# sourceMappingURL=asset-media.controller.js.map
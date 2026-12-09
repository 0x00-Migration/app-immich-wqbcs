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
import * as openapi from "@nestjs/swagger";
import { Controller, Delete, Get, Header, Headers, HttpCode, HttpStatus, Next, Param, Res } from '@nestjs/common';
import { ApiProduces, ApiTags } from '@nestjs/swagger';
import { ZodValidationException } from 'nestjs-zod';
import { HLS_PLAYLIST_CONTENT_TYPE } from "../constants.js";
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { HlsPlaylistHeaderDto, HlsSegmentHeaderDto, HlsSegmentParamDto, HlsSessionParamDto, HlsVariantParamDto, } from "../dtos/streaming.dto.js";
import { ApiTag, ImmichHeader, Permission, RouteKey } from "../enum.js";
import { Auth, Authenticated, FileResponse } from "../middleware/auth.guard.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { HlsService } from "../services/hls.service.js";
import { sendFile } from "../utils/file.js";
import { UUIDParamDto } from "../validation.js";
let VideoStreamController = class VideoStreamController {
    logger;
    service;
    constructor(logger, service) {
        this.logger = logger;
        this.service = service;
    }
    getMainPlaylist(auth, { id }) {
        return this.service.getMainPlaylist(auth, id);
    }
    getMediaPlaylist(auth, { id, sessionId, variantIndex }, headers) {
        try {
            headers = HlsPlaylistHeaderDto.create(headers);
        }
        catch (error) {
            throw new ZodValidationException(error);
        }
        return this.service.getMediaPlaylist(auth, id, sessionId, variantIndex, headers[ImmichHeader.HlsPosition]);
    }
    async getSegment(auth, { id, sessionId, variantIndex, filename }, headers, res, next) {
        try {
            headers = HlsSegmentHeaderDto.create(headers);
        }
        catch (error) {
            throw new ZodValidationException(error);
        }
        await sendFile(res, next, () => this.service.getSegment(auth, id, sessionId, variantIndex, filename, headers[ImmichHeader.HlsInitSegment]), this.logger);
    }
    async endSession(auth, { id, sessionId }) {
        await this.service.endSession(auth, id, sessionId);
    }
};
__decorate([
    Get(':id/video/stream/main.m3u8'),
    Authenticated({ permission: Permission.AssetView, sharedLink: true }),
    Header('Cache-Control', 'no-cache'),
    Header('Content-Type', HLS_PLAYLIST_CONTENT_TYPE),
    ApiProduces(HLS_PLAYLIST_CONTENT_TYPE),
    Endpoint({
        summary: 'Get HLS main playlist',
        description: 'Returns an HLS main playlist with all available variants for the asset.',
        history: new HistoryBuilder().added('v3').alpha('v3'),
    }),
    openapi.ApiResponse({ status: 200, type: String }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", void 0)
], VideoStreamController.prototype, "getMainPlaylist", null);
__decorate([
    Get(':id/video/stream/:sessionId/:variantIndex/playlist.m3u8'),
    Authenticated({ permission: Permission.AssetView, sharedLink: true }),
    Header('Cache-Control', 'no-cache'),
    Header('Content-Type', HLS_PLAYLIST_CONTENT_TYPE),
    ApiProduces(HLS_PLAYLIST_CONTENT_TYPE),
    Endpoint({
        summary: 'Get HLS media playlist',
        description: 'Returns an HLS media playlist for one variant of the streaming session.',
        history: new HistoryBuilder().added('v3').alpha('v3'),
    }),
    openapi.ApiResponse({ status: 200, type: String }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Headers()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, HlsVariantParamDto,
        HlsPlaylistHeaderDto]),
    __metadata("design:returntype", void 0)
], VideoStreamController.prototype, "getMediaPlaylist", null);
__decorate([
    Get(':id/video/stream/:sessionId/:variantIndex/:filename'),
    FileResponse(),
    Authenticated({ permission: Permission.AssetView, sharedLink: true }),
    Endpoint({
        summary: 'Get HLS segment or init file',
        description: 'Streams an HLS init segment (init.mp4) or media segment (seg_N.m4s).',
        history: new HistoryBuilder().added('v3').alpha('v3'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Headers()),
    __param(3, Res()),
    __param(4, Next()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, HlsSegmentParamDto,
        HlsSegmentHeaderDto, Object, Function]),
    __metadata("design:returntype", Promise)
], VideoStreamController.prototype, "getSegment", null);
__decorate([
    Delete(':id/video/stream/:sessionId'),
    HttpCode(HttpStatus.NO_CONTENT),
    Authenticated({ permission: Permission.AssetView, sharedLink: true }),
    Endpoint({
        summary: 'End HLS streaming session',
        description: 'Releases server resources for the streaming session.',
        history: new HistoryBuilder().added('v3').alpha('v3'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, HlsSessionParamDto]),
    __metadata("design:returntype", Promise)
], VideoStreamController.prototype, "endSession", null);
VideoStreamController = __decorate([
    ApiTags(ApiTag.Assets),
    Controller(RouteKey.Asset),
    __metadata("design:paramtypes", [LoggingRepository,
        HlsService])
], VideoStreamController);
export { VideoStreamController };
//# sourceMappingURL=video-stream.controller.js.map
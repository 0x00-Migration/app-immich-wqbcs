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
import * as openapi_import_1 from "../dtos/shared-link.dto.js";
import * as openapi_import_2 from "../dtos/asset-ids.response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query, Req, Res, } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AssetIdsDto } from "../dtos/asset.dto.js";
import { SharedLinkCreateDto, SharedLinkEditDto, SharedLinkLoginDto, SharedLinkSearchDto, } from "../dtos/shared-link.dto.js";
import { ApiTag, ImmichCookie, Permission } from "../enum.js";
import { Auth, Authenticated, GetLoginDetails } from "../middleware/auth.guard.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { SharedLinkService } from "../services/shared-link.service.js";
import { respondWithCookie } from "../utils/response.js";
import { UUIDParamDto } from "../validation.js";
const getAuthTokens = (cookies) => {
    return cookies?.[ImmichCookie.SharedLinkToken]?.split(',') || [];
};
const merge = (cookies, token) => {
    const authTokens = getAuthTokens(cookies);
    if (!authTokens.includes(token)) {
        authTokens.push(token);
    }
    return authTokens.join(',');
};
let SharedLinkController = class SharedLinkController {
    service;
    logger;
    constructor(service, logger) {
        this.service = service;
        this.logger = logger;
    }
    getAllSharedLinks(auth, dto) {
        return this.service.getAll(auth, dto);
    }
    async sharedLinkLogin(auth, dto, req, res, loginDetails) {
        const { sharedLink, token } = await this.service.login(auth, dto);
        return respondWithCookie(res, sharedLink, {
            isSecure: loginDetails.isSecure,
            values: [{ key: ImmichCookie.SharedLinkToken, value: merge(req.cookies, token) }],
        });
    }
    getMySharedLink(auth, req) {
        return this.service.getMine(auth, getAuthTokens(req.cookies));
    }
    getSharedLinkById(auth, { id }) {
        return this.service.get(auth, id);
    }
    createSharedLink(auth, dto) {
        return this.service.create(auth, dto);
    }
    updateSharedLink(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    removeSharedLink(auth, { id }) {
        return this.service.remove(auth, id);
    }
    addSharedLinkAssets(auth, { id }, dto) {
        return this.service.addAssets(auth, id, dto);
    }
    removeSharedLinkAssets(auth, { id }, dto) {
        return this.service.removeAssets(auth, id, dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.SharedLinkRead }),
    Endpoint({
        summary: 'Retrieve all shared links',
        description: 'Retrieve a list of all shared links.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.SharedLinkResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SharedLinkSearchDto]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "getAllSharedLinks", null);
__decorate([
    Post('login'),
    Authenticated({ sharedLink: true }),
    Endpoint({
        summary: 'Shared link login',
        description: 'Login to a password protected shared link',
        history: new HistoryBuilder().added('v2.6.0').beta('v2.6.0'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.SharedLinkResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __param(2, Req()),
    __param(3, Res({ passthrough: true })),
    __param(4, GetLoginDetails()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SharedLinkLoginDto, Object, Object, Object]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "sharedLinkLogin", null);
__decorate([
    Get('me'),
    Authenticated({ sharedLink: true }),
    Endpoint({
        summary: 'Retrieve current shared link',
        description: 'Retrieve the current shared link associated with authentication method.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.SharedLinkResponseDto }),
    __param(0, Auth()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "getMySharedLink", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.SharedLinkRead }),
    Endpoint({
        summary: 'Retrieve a shared link',
        description: 'Retrieve a specific shared link by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.SharedLinkResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "getSharedLinkById", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.SharedLinkCreate }),
    Endpoint({
        summary: 'Create a shared link',
        description: 'Create a new shared link.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.SharedLinkResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SharedLinkCreateDto]),
    __metadata("design:returntype", void 0)
], SharedLinkController.prototype, "createSharedLink", null);
__decorate([
    Patch(':id'),
    Authenticated({ permission: Permission.SharedLinkUpdate }),
    Endpoint({
        summary: 'Update a shared link',
        description: 'Update an existing shared link by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.SharedLinkResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        SharedLinkEditDto]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "updateSharedLink", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.SharedLinkDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a shared link',
        description: 'Delete a specific shared link by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "removeSharedLink", null);
__decorate([
    Put(':id/assets'),
    Authenticated({ permission: Permission.SharedLinkUpdate }),
    Endpoint({
        summary: 'Add assets to a shared link',
        description: 'Add assets to a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.AssetIdsResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetIdsDto]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "addSharedLinkAssets", null);
__decorate([
    Delete(':id/assets'),
    Authenticated({ permission: Permission.SharedLinkUpdate }),
    Endpoint({
        summary: 'Remove assets from a shared link',
        description: 'Remove assets from a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.AssetIdsResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetIdsDto]),
    __metadata("design:returntype", Promise)
], SharedLinkController.prototype, "removeSharedLinkAssets", null);
SharedLinkController = __decorate([
    ApiTags(ApiTag.SharedLinks),
    Controller('shared-links'),
    __metadata("design:paramtypes", [SharedLinkService,
        LoggingRepository])
], SharedLinkController);
export { SharedLinkController };
//# sourceMappingURL=shared-link.controller.js.map
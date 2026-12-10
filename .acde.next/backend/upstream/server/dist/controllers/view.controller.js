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
import * as openapi_import_1 from "../dtos/asset-response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { ViewService } from "../services/view.service.js";
let ViewController = class ViewController {
    service;
    constructor(service) {
        this.service = service;
    }
    getUniqueOriginalPaths(auth) {
        return this.service.getUniqueOriginalPaths(auth);
    }
    getAssetsByOriginalPath(auth, path) {
        return this.service.getAssetsByOriginalPath(auth, path);
    }
};
__decorate([
    Get('folder/unique-paths'),
    Authenticated({ permission: Permission.FolderRead }),
    Endpoint({
        summary: 'Retrieve unique paths',
        description: 'Retrieve a list of unique folder paths from asset original paths.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [String] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ViewController.prototype, "getUniqueOriginalPaths", null);
__decorate([
    Get('folder'),
    Authenticated({ permission: Permission.FolderRead }),
    Endpoint({
        summary: 'Retrieve assets by original path',
        description: 'Retrieve assets that are children of a specific folder.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.AssetResponseDto] }),
    __param(0, Auth()),
    __param(1, Query('path')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ViewController.prototype, "getAssetsByOriginalPath", null);
ViewController = __decorate([
    ApiTags(ApiTag.Views),
    Controller('view'),
    __metadata("design:paramtypes", [ViewService])
], ViewController);
export { ViewController };
//# sourceMappingURL=view.controller.js.map
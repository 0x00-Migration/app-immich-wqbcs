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
import * as openapi_import_1 from "../dtos/trash.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { TrashService } from "../services/trash.service.js";
let TrashController = class TrashController {
    service;
    constructor(service) {
        this.service = service;
    }
    emptyTrash(auth) {
        return this.service.empty(auth);
    }
    restoreTrash(auth) {
        return this.service.restore(auth);
    }
    restoreAssets(auth, dto) {
        return this.service.restoreAssets(auth, dto);
    }
};
__decorate([
    Post('empty'),
    Authenticated({ permission: Permission.AssetDelete }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Empty trash',
        description: 'Permanently delete all items in the trash.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.TrashResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TrashController.prototype, "emptyTrash", null);
__decorate([
    Post('restore'),
    Authenticated({ permission: Permission.AssetDelete }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Restore trash',
        description: 'Restore all items in the trash.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.TrashResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TrashController.prototype, "restoreTrash", null);
__decorate([
    Post('restore/assets'),
    Authenticated({ permission: Permission.AssetDelete }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Restore assets',
        description: 'Restore specific assets from the trash.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.TrashResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, BulkIdsDto]),
    __metadata("design:returntype", Promise)
], TrashController.prototype, "restoreAssets", null);
TrashController = __decorate([
    ApiTags(ApiTag.Trash),
    Controller('trash'),
    __metadata("design:paramtypes", [TrashService])
], TrashController);
export { TrashController };
//# sourceMappingURL=trash.controller.js.map
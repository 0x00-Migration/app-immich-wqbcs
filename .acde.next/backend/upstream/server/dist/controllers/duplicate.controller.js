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
import * as openapi_import_1 from "../dtos/duplicate.dto.js";
import * as openapi_import_2 from "../dtos/asset-ids.response.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import { DuplicateResolveDto } from "../dtos/duplicate.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { DuplicateService } from "../services/duplicate.service.js";
import { UUIDParamDto } from "../validation.js";
let DuplicateController = class DuplicateController {
    service;
    constructor(service) {
        this.service = service;
    }
    getAssetDuplicates(auth) {
        return this.service.getDuplicates(auth);
    }
    deleteDuplicates(auth, dto) {
        return this.service.deleteAll(auth, dto);
    }
    deleteDuplicate(auth, { id }) {
        return this.service.delete(auth, id);
    }
    resolveDuplicates(auth, dto) {
        return this.service.resolve(auth, dto);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.DuplicateRead }),
    Endpoint({
        summary: 'Retrieve duplicates',
        description: 'Retrieve a list of duplicate assets available to the authenticated user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.DuplicateResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DuplicateController.prototype, "getAssetDuplicates", null);
__decorate([
    Delete(),
    Authenticated({ permission: Permission.DuplicateDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete duplicates',
        description: 'Delete multiple duplicate assets specified by their IDs.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, BulkIdsDto]),
    __metadata("design:returntype", Promise)
], DuplicateController.prototype, "deleteDuplicates", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.DuplicateDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Dismiss a duplicate group',
        description: 'Dismiss a duplicate group by its ID, unlinking all assets in the group without deleting them.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], DuplicateController.prototype, "deleteDuplicate", null);
__decorate([
    Post('resolve'),
    HttpCode(HttpStatus.OK),
    Authenticated({ permission: Permission.DuplicateDelete }),
    Endpoint({
        summary: 'Resolve duplicate groups',
        description: 'Resolve duplicate groups by synchronizing metadata across assets and deleting/trashing duplicates.',
        history: new HistoryBuilder().added('v3.0.0').alpha('v3.0.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: [openapi_import_2.BulkIdResponseDto] }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, DuplicateResolveDto]),
    __metadata("design:returntype", Promise)
], DuplicateController.prototype, "resolveDuplicates", null);
DuplicateController = __decorate([
    ApiTags(ApiTag.Duplicates),
    Controller('duplicates'),
    __metadata("design:paramtypes", [DuplicateService])
], DuplicateController);
export { DuplicateController };
//# sourceMappingURL=duplicate.controller.js.map
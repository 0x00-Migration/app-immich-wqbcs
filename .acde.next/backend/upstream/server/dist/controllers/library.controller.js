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
import * as openapi_import_1 from "../dtos/library.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { CreateLibraryDto, UpdateLibraryDto, ValidateLibraryDto, } from "../dtos/library.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { LibraryService } from "../services/library.service.js";
import { UUIDParamDto } from "../validation.js";
let LibraryController = class LibraryController {
    service;
    constructor(service) {
        this.service = service;
    }
    getAllLibraries() {
        return this.service.getAll();
    }
    createLibrary(dto) {
        return this.service.create(dto);
    }
    getLibrary({ id }) {
        return this.service.get(id);
    }
    updateLibrary({ id }, dto) {
        return this.service.update(id, dto);
    }
    updateLibraryV3({ id }, dto) {
        return this.service.update(id, dto);
    }
    deleteLibrary({ id }) {
        return this.service.delete(id);
    }
    validate({ id }, dto) {
        return this.service.validate(id, dto);
    }
    getLibraryStatistics({ id }) {
        return this.service.getStatistics(id);
    }
    scanLibrary({ id }) {
        return this.service.queueScan(id);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.LibraryRead, admin: true }),
    Endpoint({
        summary: 'Retrieve libraries',
        description: 'Retrieve a list of external libraries.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.LibraryResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "getAllLibraries", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.LibraryCreate, admin: true }),
    Endpoint({
        summary: 'Create a library',
        description: 'Create a new external library.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.LibraryResponseDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateLibraryDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "createLibrary", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.LibraryRead, admin: true }),
    Endpoint({
        summary: 'Retrieve a library',
        description: 'Retrieve an external library by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.LibraryResponseDto }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "getLibrary", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.LibraryUpdate, admin: true }),
    Endpoint({
        summary: 'Update a library',
        description: 'Update an existing external library.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.LibraryResponseDto }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto, UpdateLibraryDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "updateLibrary", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.LibraryUpdate, admin: true }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.LibraryResponseDto }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto, UpdateLibraryDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "updateLibraryV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.LibraryDelete, admin: true }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a library',
        description: 'Delete an external library by its ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "deleteLibrary", null);
__decorate([
    Post(':id/validate'),
    Authenticated({ admin: true }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Validate library settings',
        description: 'Validate the settings of an external library.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.ValidateLibraryResponseDto }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto, ValidateLibraryDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "validate", null);
__decorate([
    Get(':id/statistics'),
    Authenticated({ permission: Permission.LibraryStatistics, admin: true }),
    Endpoint({
        summary: 'Retrieve library statistics',
        description: 'Retrieve statistics for a specific external library, including number of videos, images, and storage usage.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.LibraryStatsResponseDto }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "getLibraryStatistics", null);
__decorate([
    Post(':id/scan'),
    Authenticated({ permission: Permission.LibraryUpdate, admin: true }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Scan a library',
        description: 'Queue a scan for the external library to find and import new assets.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto]),
    __metadata("design:returntype", Promise)
], LibraryController.prototype, "scanLibrary", null);
LibraryController = __decorate([
    ApiTags(ApiTag.Libraries),
    Controller('libraries'),
    __metadata("design:paramtypes", [LibraryService])
], LibraryController);
export { LibraryController };
//# sourceMappingURL=library.controller.js.map
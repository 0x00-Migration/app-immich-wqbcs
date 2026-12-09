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
import * as openapi_import_1 from "../dtos/partner.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { PartnerCreateDto, PartnerSearchDto, PartnerUpdateDto } from "../dtos/partner.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { PartnerService } from "../services/partner.service.js";
import { UUIDParamDto } from "../validation.js";
let PartnerController = class PartnerController {
    service;
    constructor(service) {
        this.service = service;
    }
    getPartners(auth, dto) {
        return this.service.search(auth, dto);
    }
    createPartner(auth, dto) {
        return this.service.create(auth, dto);
    }
    createPartnerDeprecated(auth, { id }) {
        return this.service.create(auth, { sharedWithId: id });
    }
    updatePartner(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    removePartner(auth, { id }) {
        return this.service.remove(auth, id);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.PartnerRead }),
    Endpoint({
        summary: 'Retrieve partners',
        description: 'Retrieve a list of partners with whom assets are shared.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.PartnerResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PartnerSearchDto]),
    __metadata("design:returntype", Promise)
], PartnerController.prototype, "getPartners", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.PartnerCreate }),
    Endpoint({
        summary: 'Create a partner',
        description: 'Create a new partner to share assets with.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.PartnerResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PartnerCreateDto]),
    __metadata("design:returntype", Promise)
], PartnerController.prototype, "createPartner", null);
__decorate([
    Post(':id'),
    Endpoint({
        summary: 'Create a partner',
        description: 'Create a new partner to share assets with.',
        history: new HistoryBuilder().added('v1').deprecated('v1', { replacementId: 'createPartner' }),
    }),
    Authenticated({ permission: Permission.PartnerCreate }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.PartnerResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PartnerController.prototype, "createPartnerDeprecated", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.PartnerUpdate }),
    Endpoint({
        summary: 'Update a partner',
        description: "Specify whether a partner's assets should appear in the user's timeline.",
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PartnerResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        PartnerUpdateDto]),
    __metadata("design:returntype", Promise)
], PartnerController.prototype, "updatePartner", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.PartnerDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Remove a partner',
        description: 'Stop sharing assets with a partner.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PartnerController.prototype, "removePartner", null);
PartnerController = __decorate([
    ApiTags(ApiTag.Partners),
    Controller('partners'),
    __metadata("design:paramtypes", [PartnerService])
], PartnerController);
export { PartnerController };
//# sourceMappingURL=partner.controller.js.map
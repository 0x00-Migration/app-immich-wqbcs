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
import * as openapi_import_1 from "../dtos/person.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AssetFaceCreateDto, AssetFaceDeleteDto, FaceDto, } from "../dtos/person.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { PersonService } from "../services/person.service.js";
import { UUIDParamDto } from "../validation.js";
let FaceController = class FaceController {
    service;
    constructor(service) {
        this.service = service;
    }
    createFace(auth, dto) {
        return this.service.createFace(auth, dto);
    }
    getFaces(auth, dto) {
        return this.service.getFacesById(auth, dto);
    }
    reassignFacesById(auth, { id }, dto) {
        return this.service.reassignFacesById(auth, id, dto);
    }
    deleteFace(auth, { id }, dto) {
        return this.service.deleteFace(auth, id, dto);
    }
};
__decorate([
    Post(),
    Authenticated({ permission: Permission.FaceCreate }),
    Endpoint({
        summary: 'Create a face',
        description: 'Create a new face that has not been discovered by facial recognition. The content of the bounding box is considered a face.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AssetFaceCreateDto]),
    __metadata("design:returntype", void 0)
], FaceController.prototype, "createFace", null);
__decorate([
    Get(),
    Authenticated({ permission: Permission.FaceRead }),
    Endpoint({
        summary: 'Retrieve faces for asset',
        description: 'Retrieve all faces belonging to an asset.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.AssetFaceResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, FaceDto]),
    __metadata("design:returntype", Promise)
], FaceController.prototype, "getFaces", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.FaceUpdate }),
    Endpoint({
        summary: 'Re-assign a face to another person',
        description: 'Re-assign the face provided in the body to the person identified by the id in the path parameter.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PersonResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        FaceDto]),
    __metadata("design:returntype", Promise)
], FaceController.prototype, "reassignFacesById", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.FaceDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a face',
        description: 'Delete a face identified by the id. Optionally can be force deleted.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto, AssetFaceDeleteDto]),
    __metadata("design:returntype", Promise)
], FaceController.prototype, "deleteFace", null);
FaceController = __decorate([
    ApiTags(ApiTag.Faces),
    Controller('faces'),
    __metadata("design:paramtypes", [PersonService])
], FaceController);
export { FaceController };
//# sourceMappingURL=face.controller.js.map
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
import * as openapi_import_1 from "../dtos/notification.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { NotificationDeleteAllDto, NotificationSearchDto, NotificationUpdateAllDto, NotificationUpdateDto, } from "../dtos/notification.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { NotificationService } from "../services/notification.service.js";
import { UUIDParamDto } from "../validation.js";
let NotificationController = class NotificationController {
    service;
    constructor(service) {
        this.service = service;
    }
    getNotifications(auth, dto) {
        return this.service.search(auth, dto);
    }
    updateNotifications(auth, dto) {
        return this.service.updateAll(auth, dto);
    }
    deleteNotifications(auth, dto) {
        return this.service.deleteAll(auth, dto);
    }
    getNotification(auth, { id }) {
        return this.service.get(auth, id);
    }
    updateNotification(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteNotification(auth, { id }) {
        return this.service.delete(auth, id);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.NotificationRead }),
    Endpoint({
        summary: 'Retrieve notifications',
        description: 'Retrieve a list of notifications.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.NotificationDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, NotificationSearchDto]),
    __metadata("design:returntype", Promise)
], NotificationController.prototype, "getNotifications", null);
__decorate([
    Put(),
    Authenticated({ permission: Permission.NotificationUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Update notifications',
        description: 'Update a list of notifications. Allows to bulk-set the read status of notifications.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, NotificationUpdateAllDto]),
    __metadata("design:returntype", Promise)
], NotificationController.prototype, "updateNotifications", null);
__decorate([
    Delete(),
    Authenticated({ permission: Permission.NotificationDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete notifications',
        description: 'Delete a list of notifications at once.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, NotificationDeleteAllDto]),
    __metadata("design:returntype", Promise)
], NotificationController.prototype, "deleteNotifications", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.NotificationRead }),
    Endpoint({
        summary: 'Get a notification',
        description: 'Retrieve a specific notification identified by id.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.NotificationDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], NotificationController.prototype, "getNotification", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.NotificationUpdate }),
    Endpoint({
        summary: 'Update a notification',
        description: 'Update a specific notification to set its read status.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.NotificationDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        NotificationUpdateDto]),
    __metadata("design:returntype", Promise)
], NotificationController.prototype, "updateNotification", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.NotificationDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a notification',
        description: 'Delete a specific notification.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], NotificationController.prototype, "deleteNotification", null);
NotificationController = __decorate([
    ApiTags(ApiTag.Notifications),
    Controller('notifications'),
    __metadata("design:paramtypes", [NotificationService])
], NotificationController);
export { NotificationController };
//# sourceMappingURL=notification.controller.js.map
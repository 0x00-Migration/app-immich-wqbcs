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
import { Body, Controller, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { SystemConfigSmtpDto } from "../dtos/config.dto.js";
import { NotificationCreateDto, TemplateDto, } from "../dtos/notification.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { EmailTemplate } from "../repositories/email.repository.js";
import { NotificationAdminService } from "../services/notification-admin.service.js";
let NotificationAdminController = class NotificationAdminController {
    service;
    constructor(service) {
        this.service = service;
    }
    createNotification(auth, dto) {
        return this.service.create(auth, dto);
    }
    sendTestEmailAdmin(auth, dto) {
        return this.service.sendTestEmail(auth.user.id, dto);
    }
    getNotificationTemplateAdmin(auth, name, dto) {
        return this.service.getTemplate(name, dto.template);
    }
};
__decorate([
    Post(),
    Authenticated({ permission: Permission.NotificationCreate, admin: true }),
    Endpoint({
        summary: 'Create a notification',
        description: 'Create a new notification for a specific user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.NotificationDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, NotificationCreateDto]),
    __metadata("design:returntype", Promise)
], NotificationAdminController.prototype, "createNotification", null);
__decorate([
    Post('test-email'),
    Authenticated({ permission: Permission.NotificationCreate, admin: true }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Send test email',
        description: 'Send a test email using the provided SMTP configuration.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.TestEmailResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SystemConfigSmtpDto]),
    __metadata("design:returntype", Promise)
], NotificationAdminController.prototype, "sendTestEmailAdmin", null);
__decorate([
    Post('templates/:name'),
    Authenticated({ permission: Permission.NotificationCreate, admin: true }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Render email template',
        description: 'Retrieve a preview of the provided email template.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.TemplateResponseDto }),
    __param(0, Auth()),
    __param(1, Param('name')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, TemplateDto]),
    __metadata("design:returntype", Promise)
], NotificationAdminController.prototype, "getNotificationTemplateAdmin", null);
NotificationAdminController = __decorate([
    ApiTags(ApiTag.NotificationsAdmin),
    Controller('admin/notifications'),
    __metadata("design:paramtypes", [NotificationAdminService])
], NotificationAdminController);
export { NotificationAdminController };
//# sourceMappingURL=notification-admin.controller.js.map
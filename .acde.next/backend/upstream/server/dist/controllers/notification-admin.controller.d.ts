import type { AuthDto } from "../dtos/auth.dto.js";
import { SystemConfigSmtpDto } from "../dtos/config.dto.js";
import { NotificationCreateDto, NotificationDto, TemplateDto, TemplateResponseDto, TestEmailResponseDto } from "../dtos/notification.dto.js";
import { EmailTemplate } from "../repositories/email.repository.js";
import { NotificationAdminService } from "../services/notification-admin.service.js";
export declare class NotificationAdminController {
    private service;
    constructor(service: NotificationAdminService);
    createNotification(auth: AuthDto, dto: NotificationCreateDto): Promise<NotificationDto>;
    sendTestEmailAdmin(auth: AuthDto, dto: SystemConfigSmtpDto): Promise<TestEmailResponseDto>;
    getNotificationTemplateAdmin(auth: AuthDto, name: EmailTemplate, dto: TemplateDto): Promise<TemplateResponseDto>;
}

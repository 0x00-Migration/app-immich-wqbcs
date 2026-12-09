import { AuthDto } from "../dtos/auth.dto.js";
import { SystemConfigSmtpDto } from "../dtos/config.dto.js";
import { NotificationCreateDto } from "../dtos/notification.dto.js";
import { EmailTemplate } from "../repositories/email.repository.js";
import { BaseService } from "./base.service.js";
export declare class NotificationAdminService extends BaseService {
    create(auth: AuthDto, dto: NotificationCreateDto): Promise<import("../dtos/notification.dto.js").NotificationDto>;
    sendTestEmail(id: string, dto: SystemConfigSmtpDto, tempTemplate?: string): Promise<{
        messageId: string;
    }>;
    getTemplate(name: EmailTemplate, customTemplate: string): Promise<{
        name: EmailTemplate;
        html: string;
    }>;
}

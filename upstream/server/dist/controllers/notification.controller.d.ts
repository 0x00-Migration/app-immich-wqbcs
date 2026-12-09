import type { AuthDto } from "../dtos/auth.dto.js";
import { NotificationDeleteAllDto, NotificationDto, NotificationSearchDto, NotificationUpdateAllDto, NotificationUpdateDto } from "../dtos/notification.dto.js";
import { NotificationService } from "../services/notification.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class NotificationController {
    private service;
    constructor(service: NotificationService);
    getNotifications(auth: AuthDto, dto: NotificationSearchDto): Promise<NotificationDto[]>;
    updateNotifications(auth: AuthDto, dto: NotificationUpdateAllDto): Promise<void>;
    deleteNotifications(auth: AuthDto, dto: NotificationDeleteAllDto): Promise<void>;
    getNotification(auth: AuthDto, { id }: UUIDParamDto): Promise<NotificationDto>;
    updateNotification(auth: AuthDto, { id }: UUIDParamDto, dto: NotificationUpdateDto): Promise<NotificationDto>;
    deleteNotification(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
}

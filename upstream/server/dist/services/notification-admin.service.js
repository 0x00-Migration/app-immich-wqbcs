var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapNotification } from "../dtos/notification.dto.js";
import { NotificationLevel, NotificationType } from "../enum.js";
import { EmailTemplate } from "../repositories/email.repository.js";
import { BaseService } from "./base.service.js";
import { getExternalDomain } from "../utils/misc.js";
let NotificationAdminService = class NotificationAdminService extends BaseService {
    async create(auth, dto) {
        const item = await this.notificationRepository.create({
            userId: dto.userId,
            type: dto.type ?? NotificationType.Custom,
            level: dto.level ?? NotificationLevel.Info,
            title: dto.title,
            description: dto.description,
            data: dto.data,
        });
        return mapNotification(item);
    }
    async sendTestEmail(id, dto, tempTemplate) {
        const user = await this.userRepository.get(id, { withDeleted: false });
        if (!user) {
            throw new Error('User not found');
        }
        try {
            await this.emailRepository.verifySmtp(dto.transport);
        }
        catch (error) {
            throw new BadRequestException('Failed to verify SMTP configuration', { cause: error });
        }
        const { server } = await this.getConfig({ withCache: false });
        const { html, text } = await this.emailRepository.renderEmail({
            template: EmailTemplate.TEST_EMAIL,
            data: {
                baseUrl: getExternalDomain(server),
                displayName: user.name,
            },
            customTemplate: tempTemplate,
        });
        const { messageId } = await this.emailRepository.sendEmail({
            to: user.email,
            subject: 'Test email from Immich',
            html,
            text,
            from: dto.from,
            replyTo: dto.replyTo || dto.from,
            smtp: dto.transport,
        });
        return { messageId };
    }
    async getTemplate(name, customTemplate) {
        const { server, templates } = await this.getConfig({ withCache: false });
        let templateResponse;
        switch (name) {
            case EmailTemplate.WELCOME: {
                const { html: _welcomeHtml } = await this.emailRepository.renderEmail({
                    template: EmailTemplate.WELCOME,
                    data: {
                        baseUrl: getExternalDomain(server),
                        displayName: 'John Doe',
                        username: 'john@doe.com',
                        password: 'thisIsAPassword123',
                    },
                    customTemplate: customTemplate || templates.email.welcomeTemplate,
                });
                templateResponse = _welcomeHtml;
                break;
            }
            case EmailTemplate.ALBUM_UPDATE: {
                const { html: _updateAlbumHtml } = await this.emailRepository.renderEmail({
                    template: EmailTemplate.ALBUM_UPDATE,
                    data: {
                        baseUrl: getExternalDomain(server),
                        albumId: '1',
                        albumName: 'Favorite Photos',
                        recipientName: 'Jane Doe',
                        cid: undefined,
                    },
                    customTemplate: customTemplate || templates.email.albumInviteTemplate,
                });
                templateResponse = _updateAlbumHtml;
                break;
            }
            case EmailTemplate.ALBUM_INVITE: {
                const { html } = await this.emailRepository.renderEmail({
                    template: EmailTemplate.ALBUM_INVITE,
                    data: {
                        baseUrl: getExternalDomain(server),
                        albumId: '1',
                        albumName: "John Doe's Favorites",
                        senderName: 'John Doe',
                        recipientName: 'Jane Doe',
                        cid: undefined,
                    },
                    customTemplate: customTemplate || templates.email.albumInviteTemplate,
                });
                templateResponse = html;
                break;
            }
            default: {
                templateResponse = '';
                break;
            }
        }
        return { name, html: templateResponse };
    }
};
NotificationAdminService = __decorate([
    Injectable()
], NotificationAdminService);
export { NotificationAdminService };
//# sourceMappingURL=notification-admin.service.js.map
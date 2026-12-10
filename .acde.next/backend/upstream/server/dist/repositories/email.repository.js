var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var EmailRepository_1;
import { Injectable } from '@nestjs/common';
import { createTransport } from 'nodemailer';
import { createElement } from 'react';
import { render } from 'react-email';
import { AlbumInviteEmail } from "../emails/album-invite.email.js";
import { AlbumUpdateEmail } from "../emails/album-update.email.js";
import { TestEmail } from "../emails/test.email.js";
import { WelcomeEmail } from "../emails/welcome.email.js";
import { LoggingRepository } from "./logging.repository.js";
export var EmailTemplate;
(function (EmailTemplate) {
    EmailTemplate["TEST_EMAIL"] = "test";
    EmailTemplate["WELCOME"] = "welcome";
    EmailTemplate["RESET_PASSWORD"] = "reset-password";
    EmailTemplate["ALBUM_INVITE"] = "album-invite";
    EmailTemplate["ALBUM_UPDATE"] = "album-update";
})(EmailTemplate || (EmailTemplate = {}));
let EmailRepository = EmailRepository_1 = class EmailRepository {
    logger;
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(EmailRepository_1.name);
    }
    verifySmtp(options) {
        const transport = this.createTransport(options);
        try {
            return transport.verify();
        }
        finally {
            transport.close();
        }
    }
    async renderEmail(request) {
        const component = this.render(request);
        const html = await render(component, { pretty: false });
        const text = await render(component, { plainText: true });
        return { html, text };
    }
    sendEmail({ to, from, subject, html, text, smtp, imageAttachments }) {
        this.logger.debug(`Sending email to ${to} with subject: ${subject}`);
        const transport = this.createTransport(smtp);
        const attachments = imageAttachments?.map((attachment) => ({
            filename: attachment.filename,
            path: attachment.path,
            cid: attachment.cid,
        }));
        try {
            return transport.sendMail({ to, from, subject, html, text, attachments });
        }
        finally {
            transport.close();
        }
    }
    render({ template, data, customTemplate }) {
        switch (template) {
            case EmailTemplate.TEST_EMAIL: {
                return createElement(TestEmail, { ...data, customTemplate });
            }
            case EmailTemplate.WELCOME: {
                return createElement(WelcomeEmail, { ...data, customTemplate });
            }
            case EmailTemplate.ALBUM_INVITE: {
                return createElement(AlbumInviteEmail, { ...data, customTemplate });
            }
            case EmailTemplate.ALBUM_UPDATE: {
                return createElement(AlbumUpdateEmail, { ...data, customTemplate });
            }
        }
    }
    createTransport(options) {
        return createTransport({
            host: options.host,
            port: options.port,
            tls: { rejectUnauthorized: !options.ignoreCert },
            secure: options.secure,
            auth: options.username || options.password
                ? {
                    user: options.username,
                    pass: options.password,
                }
                : undefined,
            connectionTimeout: 5000,
        });
    }
};
EmailRepository = EmailRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository])
], EmailRepository);
export { EmailRepository };
//# sourceMappingURL=email.repository.js.map
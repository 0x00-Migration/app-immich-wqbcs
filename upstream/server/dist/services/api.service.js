var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ApiService_1;
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { escape } from 'lodash-es';
import { readFileSync } from 'node:fs';
import { ConfigRepository } from "../repositories/config.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AuthService } from "./auth.service.js";
import { SharedLinkService } from "./shared-link.service.js";
export const render = (index, meta) => {
    const [title, description, imageUrl] = [meta.title, meta.description, meta.imageUrl].map((item) => item ? escape(item) : '');
    const tags = `
    <meta name="description" content="${description}" />

    <!-- Facebook Meta Tags -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    ${imageUrl ? `<meta property="og:image" content="${imageUrl}" />` : ''}`;
    return index.replace('<!-- metadata:tags -->', () => tags);
};
let ApiService = ApiService_1 = class ApiService {
    authService;
    sharedLinkService;
    configRepository;
    logger;
    constructor(authService, sharedLinkService, configRepository, logger) {
        this.authService = authService;
        this.sharedLinkService = sharedLinkService;
        this.configRepository = configRepository;
        this.logger = logger;
        this.logger.setContext(ApiService_1.name);
    }
    ssr(excludePaths) {
        const { resourcePaths } = this.configRepository.getEnv();
        let index = '';
        try {
            index = readFileSync(resourcePaths.web.indexHtml).toString();
        }
        catch {
            this.logger.warn(`Unable to open ${resourcePaths.web.indexHtml}, skipping SSR.`);
        }
        return async (request, res, next) => {
            const method = request.method.toLowerCase();
            if (request.url.startsWith('/api') ||
                (method !== 'get' && method !== 'head') ||
                excludePaths.some((item) => request.url.startsWith(item))) {
                return next();
            }
            const responseType = request.accepts('text/html');
            if (!responseType) {
                throw new NotAcceptableException(`The route ${request.path} was requested as ${request.header('accept')}, but only returns text/html`);
            }
            let status = 200;
            let html = index;
            const defaultDomain = request.host ? `${request.protocol}://${request.host}` : undefined;
            let meta = null;
            const shareKey = request.url.match(/^\/share\/(.+)$/);
            if (shareKey) {
                try {
                    const key = shareKey[1];
                    const auth = await this.authService.validateSharedLinkKey(key);
                    meta = await this.sharedLinkService.getMetadataTags(auth, defaultDomain);
                }
                catch {
                    status = 404;
                }
            }
            const shareSlug = request.url.match(/^\/s\/(.+)$/);
            if (shareSlug) {
                try {
                    const slug = shareSlug[1];
                    const auth = await this.authService.validateSharedLinkSlug(slug);
                    meta = await this.sharedLinkService.getMetadataTags(auth, defaultDomain);
                }
                catch {
                    status = 404;
                }
            }
            if (meta) {
                html = render(index, meta);
            }
            res.status(status).type(responseType).header('Cache-Control', 'no-store').send(html);
        };
    }
};
ApiService = ApiService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AuthService,
        SharedLinkService,
        ConfigRepository,
        LoggingRepository])
], ApiService);
export { ApiService };
//# sourceMappingURL=api.service.js.map
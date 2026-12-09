var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuthGuard_1;
import { Injectable, SetMetadata, applyDecorators, createParamDecorator, } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ApiBearerAuth, ApiCookieAuth, ApiExtension, ApiOkResponse, ApiQuery, ApiSecurity } from '@nestjs/swagger';
import { ApiCustomExtension, ImmichQuery, MetadataKey } from "../enum.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AuthService } from "../services/auth.service.js";
import { getUserAgentDetails } from "../utils/request.js";
export const getAuthenticatedOptions = (reflector, targets) => {
    const options = reflector.getAllAndOverride(MetadataKey.AuthRoute, targets);
    return options && { sharedLink: false, admin: false, public: false, setup: false, ...options };
};
export const Authenticated = (options = {}) => {
    const decorators = [SetMetadata(MetadataKey.AuthRoute, options)];
    if (!options.public) {
        decorators.push(ApiBearerAuth(), ApiCookieAuth(), ApiSecurity(MetadataKey.ApiKeySecurity));
    }
    if (options.admin) {
        decorators.push(ApiExtension(ApiCustomExtension.AdminOnly, true));
    }
    if (options?.permission) {
        decorators.push(ApiExtension(ApiCustomExtension.Permission, options.permission));
    }
    if (options?.sharedLink) {
        decorators.push(ApiQuery({ name: ImmichQuery.SharedLinkKey, type: String, required: false }), ApiQuery({ name: ImmichQuery.SharedLinkSlug, type: String, required: false }));
    }
    return applyDecorators(...decorators);
};
export const Auth = createParamDecorator((data, context) => {
    return context.switchToHttp().getRequest().user;
});
export const FileResponse = () => ApiOkResponse({
    content: { 'application/octet-stream': { schema: { type: 'string', format: 'binary' } } },
});
export const GetLoginDetails = createParamDecorator((data, context) => {
    const request = context.switchToHttp().getRequest();
    const { deviceType, deviceOS, appVersion } = getUserAgentDetails(request.headers);
    return {
        clientIp: request.ip ?? '',
        isSecure: request.secure,
        deviceType,
        deviceOS,
        appVersion,
    };
});
let AuthGuard = AuthGuard_1 = class AuthGuard {
    logger;
    reflector;
    authService;
    constructor(logger, reflector, authService) {
        this.logger = logger;
        this.reflector = reflector;
        this.authService = authService;
        this.logger.setContext(AuthGuard_1.name);
    }
    async canActivate(context) {
        const options = getAuthenticatedOptions(this.reflector, [context.getHandler(), context.getClass()]);
        if (!options) {
            throw new Error(`Route ${context.getHandler().name} does not declare @Authenticated()`);
        }
        if (options.setup) {
            await this.authService.requireSetupAvailable();
        }
        if (options.public) {
            return true;
        }
        const { admin: adminRoute, sharedLink: sharedLinkRoute, permission } = options;
        const request = context.switchToHttp().getRequest();
        request.user = await this.authService.authenticate({
            headers: request.headers,
            queryParams: request.query,
            metadata: { adminRoute, sharedLinkRoute, permission, uri: request.path },
        });
        return true;
    }
};
AuthGuard = AuthGuard_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository,
        Reflector,
        AuthService])
], AuthGuard);
export { AuthGuard };
//# sourceMappingURL=auth.guard.js.map
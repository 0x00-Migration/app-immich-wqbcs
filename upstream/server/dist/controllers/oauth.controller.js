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
import * as openapi_import_1 from "../dtos/auth.dto.js";
import * as openapi_import_2 from "../dtos/user.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Redirect, Req, Res } from '@nestjs/common';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { OAuthBackchannelLogoutDto, OAuthCallbackDto, OAuthConfigDto, } from "../dtos/auth.dto.js";
import { ApiTag, AuthType, ImmichCookie } from "../enum.js";
import { Auth, Authenticated, GetLoginDetails } from "../middleware/auth.guard.js";
import { AuthService } from "../services/auth.service.js";
import { respondWithCookie } from "../utils/response.js";
let OAuthController = class OAuthController {
    service;
    constructor(service) {
        this.service = service;
    }
    redirectOAuthToMobile(request) {
        return {
            url: this.service.getMobileRedirect(request.url),
            statusCode: HttpStatus.TEMPORARY_REDIRECT,
        };
    }
    async startOAuth(dto, res, loginDetails) {
        const { url, state, codeVerifier } = await this.service.authorize(dto);
        return respondWithCookie(res, { url }, {
            isSecure: loginDetails.isSecure,
            values: [
                { key: ImmichCookie.OAuthState, value: dto.state ? null : state },
                { key: ImmichCookie.OAuthCodeVerifier, value: codeVerifier },
            ],
        });
    }
    async finishOAuth(request, res, dto, loginDetails) {
        const body = await this.service.callback(dto, request.headers, loginDetails);
        res.clearCookie(ImmichCookie.OAuthState);
        res.clearCookie(ImmichCookie.OAuthCodeVerifier);
        return respondWithCookie(res, body, {
            isSecure: loginDetails.isSecure,
            values: [
                { key: ImmichCookie.AccessToken, value: body.accessToken },
                { key: ImmichCookie.AuthType, value: AuthType.OAuth },
                { key: ImmichCookie.IsAuthenticated, value: 'true' },
            ],
        });
    }
    linkOAuthAccount(request, auth, dto) {
        return this.service.link(auth, dto, request.headers);
    }
    unlinkOAuthAccount(auth) {
        return this.service.unlink(auth);
    }
    async logoutOAuth(dto) {
        return this.service.backchannelLogout(dto);
    }
};
__decorate([
    Get('mobile-redirect'),
    Authenticated({ public: true }),
    Redirect(),
    Endpoint({
        summary: 'Redirect OAuth to mobile',
        description: 'Requests to this URL are automatically forwarded to the mobile app, and is used in some cases for OAuth redirecting.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], OAuthController.prototype, "redirectOAuthToMobile", null);
__decorate([
    Post('authorize'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Start OAuth',
        description: 'Initiate the OAuth authorization process.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.OAuthAuthorizeResponseDto }),
    __param(0, Body()),
    __param(1, Res({ passthrough: true })),
    __param(2, GetLoginDetails()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [OAuthConfigDto, Object, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "startOAuth", null);
__decorate([
    Post('callback'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Finish OAuth',
        description: 'Complete the OAuth authorization process by exchanging the authorization code for a session token.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.LoginResponseDto }),
    __param(0, Req()),
    __param(1, Res({ passthrough: true })),
    __param(2, Body()),
    __param(3, GetLoginDetails()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, OAuthCallbackDto, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "finishOAuth", null);
__decorate([
    Post('link'),
    Authenticated(),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Link OAuth account',
        description: 'Link an OAuth account to the authenticated user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_2.UserAdminResponseDto }),
    __param(0, Req()),
    __param(1, Auth()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, OAuthCallbackDto]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "linkOAuthAccount", null);
__decorate([
    Post('unlink'),
    Authenticated(),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Unlink OAuth account',
        description: 'Unlink the OAuth account from the authenticated user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_2.UserAdminResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "unlinkOAuthAccount", null);
__decorate([
    Post('backchannel-logout'),
    Authenticated({ public: true }),
    HttpCode(HttpStatus.OK),
    ApiConsumes('application/x-www-form-urlencoded'),
    Endpoint({
        summary: 'Backchannel OAuth logout',
        description: 'Logout the OAuth account and invalidate the session specified by the sid claim or all sessions if the sid claim is not present.',
        history: new HistoryBuilder().added('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [OAuthBackchannelLogoutDto]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "logoutOAuth", null);
OAuthController = __decorate([
    ApiTags(ApiTag.Authentication),
    Controller('oauth'),
    __metadata("design:paramtypes", [AuthService])
], OAuthController);
export { OAuthController };
//# sourceMappingURL=oauth.controller.js.map
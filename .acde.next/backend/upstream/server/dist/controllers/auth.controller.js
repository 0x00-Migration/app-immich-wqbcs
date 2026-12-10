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
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Post, Put, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { ChangePasswordDto, LoginCredentialDto, PinCodeChangeDto, PinCodeResetDto, PinCodeSetupDto, SessionUnlockDto, SignUpDto, ValidateAccessTokenResponseDto, } from "../dtos/auth.dto.js";
import { ApiTag, AuthType, ImmichCookie, Permission } from "../enum.js";
import { Auth, Authenticated, GetLoginDetails } from "../middleware/auth.guard.js";
import { AuthService } from "../services/auth.service.js";
import { respondWithCookie, respondWithoutCookie } from "../utils/response.js";
let AuthController = class AuthController {
    service;
    constructor(service) {
        this.service = service;
    }
    async login(res, loginCredential, loginDetails) {
        const body = await this.service.login(loginCredential, loginDetails);
        return respondWithCookie(res, body, {
            isSecure: loginDetails.isSecure,
            values: [
                { key: ImmichCookie.AccessToken, value: body.accessToken },
                { key: ImmichCookie.AuthType, value: AuthType.Password },
                { key: ImmichCookie.IsAuthenticated, value: 'true' },
            ],
        });
    }
    signUpAdmin(dto) {
        return this.service.adminSignUp(dto);
    }
    validateAccessToken() {
        return { authStatus: true };
    }
    changePassword(auth, dto) {
        return this.service.changePassword(auth, dto);
    }
    async logout(request, res, auth) {
        const authType = (request.cookies || {})[ImmichCookie.AuthType];
        const body = await this.service.logout(auth, authType);
        return respondWithoutCookie(res, body, [
            ImmichCookie.AccessToken,
            ImmichCookie.AuthType,
            ImmichCookie.IsAuthenticated,
        ]);
    }
    getAuthStatus(auth) {
        return this.service.getAuthStatus(auth);
    }
    setupPinCode(auth, dto) {
        return this.service.setupPinCode(auth, dto);
    }
    async changePinCode(auth, dto) {
        return this.service.changePinCode(auth, dto);
    }
    async resetPinCode(auth, dto) {
        return this.service.resetPinCode(auth, dto);
    }
    async unlockAuthSession(auth, dto) {
        return this.service.unlockSession(auth, dto);
    }
    async lockAuthSession(auth) {
        return this.service.lockSession(auth);
    }
};
__decorate([
    Post('login'),
    Endpoint({
        summary: 'Login',
        description: 'Login with username and password and receive a session token.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    Authenticated({ public: true }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.LoginResponseDto }),
    __param(0, Res({ passthrough: true })),
    __param(1, Body()),
    __param(2, GetLoginDetails()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, LoginCredentialDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    Post('admin-sign-up'),
    Endpoint({
        summary: 'Register admin',
        description: 'Create the first admin user in the system.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    Authenticated({ public: true, setup: true }),
    openapi.ApiResponse({ status: 201, type: openapi_import_2.UserAdminResponseDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SignUpDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signUpAdmin", null);
__decorate([
    Post('validateToken'),
    Endpoint({
        summary: 'Validate access token',
        description: 'Validate the current authorization method is still valid.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    Authenticated({ permission: false }),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.ValidateAccessTokenResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", ValidateAccessTokenResponseDto)
], AuthController.prototype, "validateAccessToken", null);
__decorate([
    Post('change-password'),
    Authenticated({ permission: Permission.AuthChangePassword }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Change password',
        description: 'Change the password of the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_2.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ChangePasswordDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
__decorate([
    Post('logout'),
    Authenticated(),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Logout',
        description: 'Logout the current user and invalidate the session token.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.LogoutResponseDto }),
    __param(0, Req()),
    __param(1, Res({ passthrough: true })),
    __param(2, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    Get('status'),
    Authenticated(),
    Endpoint({
        summary: 'Retrieve auth status',
        description: 'Get information about the current session, including whether the user has a password, and if the session can access locked assets.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.AuthStatusResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getAuthStatus", null);
__decorate([
    Post('pin-code'),
    Authenticated({ permission: Permission.PinCodeCreate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Setup pin code',
        description: 'Setup a new pin code for the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PinCodeSetupDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "setupPinCode", null);
__decorate([
    Put('pin-code'),
    Authenticated({ permission: Permission.PinCodeUpdate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Change pin code',
        description: 'Change the pin code for the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PinCodeChangeDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePinCode", null);
__decorate([
    Delete('pin-code'),
    Authenticated({ permission: Permission.PinCodeDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Reset pin code',
        description: 'Reset the pin code for the current user by providing the account password',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PinCodeResetDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resetPinCode", null);
__decorate([
    Post('session/unlock'),
    Authenticated(),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Unlock auth session',
        description: 'Temporarily grant the session elevated access to locked assets by providing the correct PIN code.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SessionUnlockDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "unlockAuthSession", null);
__decorate([
    Post('session/lock'),
    Authenticated(),
    Endpoint({
        summary: 'Lock auth session',
        description: 'Remove elevated access to locked assets from the current session.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    HttpCode(HttpStatus.NO_CONTENT),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "lockAuthSession", null);
AuthController = __decorate([
    ApiTags(ApiTag.Authentication),
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map
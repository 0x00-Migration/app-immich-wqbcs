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
import * as openapi_import_1 from "../dtos/passkey.dto.js";
import * as openapi_import_2 from "../dtos/auth.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, Req, Res, } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { PasskeyAuthenticationFinishDto, PasskeyRegistrationFinishDto, PasskeySearchDto, PasskeyUpdateDto, } from "../dtos/passkey.dto.js";
import { ApiTag, AuthType, ImmichCookie, Permission } from "../enum.js";
import { Auth, Authenticated, GetLoginDetails } from "../middleware/auth.guard.js";
import { PasskeyService } from "../services/passkey.service.js";
import { respondWithCookie } from "../utils/response.js";
import { UUIDParamDto } from "../validation.js";
let PasskeyController = class PasskeyController {
    service;
    constructor(service) {
        this.service = service;
    }
    startRegistration(request, auth) {
        return this.service.startRegistration(auth, request.headers);
    }
    finishRegistration(request, auth, dto, loginDetails) {
        return this.service.finishRegistration(auth, dto, request.headers, loginDetails);
    }
    startAuthentication(request) {
        return this.service.startAuthentication(request.headers);
    }
    async finishAuthentication(request, res, dto, loginDetails) {
        const body = await this.service.finishAuthentication(dto, request.headers, loginDetails);
        return respondWithCookie(res, body, {
            isSecure: loginDetails.isSecure,
            values: [
                { key: ImmichCookie.AccessToken, value: body.accessToken },
                { key: ImmichCookie.AuthType, value: AuthType.Passkey },
                { key: ImmichCookie.IsAuthenticated, value: 'true' },
            ],
        });
    }
    searchPasskeys(auth, dto) {
        return this.service.search(auth, dto);
    }
    getPasskey(auth, { id }) {
        return this.service.get(auth, id);
    }
    updatePasskey(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deletePasskey(auth, { id }) {
        return this.service.delete(auth, id);
    }
};
__decorate([
    Post('registration/start'),
    Authenticated({ permission: false }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Start passkey registration',
        description: 'Generate the options used by the browser to create a new passkey for the current user.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.PasskeyRegistrationOptionsDto }),
    __param(0, Req()),
    __param(1, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "startRegistration", null);
__decorate([
    Post('registration/finish'),
    Authenticated({ permission: false }),
    Endpoint({
        summary: 'Finish passkey registration',
        description: 'Verify the response from the authenticator and save the new passkey for the current user.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.PasskeyResponseDto }),
    __param(0, Req()),
    __param(1, Auth()),
    __param(2, Body()),
    __param(3, GetLoginDetails()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, PasskeyRegistrationFinishDto, Object]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "finishRegistration", null);
__decorate([
    Post('authentication/start'),
    Authenticated({ public: true }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Start passkey authentication',
        description: 'Generate the options used by the browser to sign in with a passkey.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.PasskeyAuthenticationOptionsDto }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "startAuthentication", null);
__decorate([
    Post('authentication/finish'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Finish passkey authentication',
        description: 'Verify the response from the authenticator and receive a session token.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_2.LoginResponseDto }),
    __param(0, Req()),
    __param(1, Res({ passthrough: true })),
    __param(2, Body()),
    __param(3, GetLoginDetails()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, PasskeyAuthenticationFinishDto, Object]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "finishAuthentication", null);
__decorate([
    Get(),
    Authenticated({ permission: Permission.PasskeyRead }),
    Endpoint({
        summary: 'Search passkeys',
        description: 'Search the passkeys of the current user.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.PasskeyResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PasskeySearchDto]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "searchPasskeys", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.PasskeyRead }),
    Endpoint({
        summary: 'Retrieve a passkey',
        description: 'Retrieve a passkey by its ID. The current user must own this passkey.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PasskeyResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "getPasskey", null);
__decorate([
    Patch(':id'),
    Authenticated({ permission: Permission.PasskeyUpdate }),
    Endpoint({
        summary: 'Update a passkey',
        description: 'Update the name of a passkey by its ID. The current user must own this passkey.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PasskeyResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        PasskeyUpdateDto]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "updatePasskey", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.PasskeyDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a passkey',
        description: 'Delete a passkey by its ID. The current user must own this passkey.',
        history: HistoryBuilder.v4().alpha('v4.0.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PasskeyController.prototype, "deletePasskey", null);
PasskeyController = __decorate([
    ApiTags(ApiTag.Passkeys),
    Controller('passkeys'),
    __metadata("design:paramtypes", [PasskeyService])
], PasskeyController);
export { PasskeyController };
//# sourceMappingURL=passkey.controller.js.map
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
import * as openapi_import_1 from "../dtos/user.dto.js";
import * as openapi_import_2 from "../dtos/calendar-heatmap.dto.js";
import * as openapi_import_3 from "../dtos/user-preferences.dto.js";
import * as openapi_import_4 from "../dtos/license.dto.js";
import * as openapi_import_5 from "../dtos/onboarding.dto.js";
import * as openapi_import_6 from "../dtos/user-profile.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Next, Param, Patch, Post, Put, Query, Res, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { ApiBody, ApiConsumes, ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { CalendarHeatmapDto } from "../dtos/calendar-heatmap.dto.js";
import { LicenseKeyDto } from "../dtos/license.dto.js";
import { OnboardingDto } from "../dtos/onboarding.dto.js";
import { UserPreferencesUpdateDto } from "../dtos/user-preferences.dto.js";
import { CreateProfileImageDto } from "../dtos/user-profile.dto.js";
import { UserUpdateMeDto } from "../dtos/user.dto.js";
import { ApiTag, Permission, RouteKey } from "../enum.js";
import { Auth, Authenticated, FileResponse } from "../middleware/auth.guard.js";
import { FileUploadInterceptor } from "../middleware/file-upload.interceptor.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { UserService } from "../services/user.service.js";
import { sendFile } from "../utils/file.js";
import { UUIDParamDto } from "../validation.js";
let UserController = class UserController {
    service;
    logger;
    constructor(service, logger) {
        this.service = service;
        this.logger = logger;
    }
    searchUsers(auth) {
        return this.service.search(auth);
    }
    getMyUser(auth) {
        return this.service.getMe(auth);
    }
    getMyCalendarHeatmap(auth, dto) {
        return this.service.getCalendarHeatmap(auth, dto);
    }
    updateMyUser(auth, dto) {
        return this.service.updateMe(auth, dto);
    }
    updateMyUserV3(auth, dto) {
        return this.service.updateMe(auth, dto);
    }
    getMyPreferences(auth) {
        return this.service.getMyPreferences(auth);
    }
    updateMyPreferences(auth, dto) {
        return this.service.updateMyPreferences(auth, dto);
    }
    updateMyPreferencesV3(auth, dto) {
        return this.service.updateMyPreferences(auth, dto);
    }
    getUserLicense(auth) {
        return this.service.getLicense(auth);
    }
    async setUserLicense(auth, license) {
        return this.service.setLicense(auth, license);
    }
    async deleteUserLicense(auth) {
        await this.service.deleteLicense(auth);
    }
    getUserOnboarding(auth) {
        return this.service.getOnboarding(auth);
    }
    async setUserOnboarding(auth, Onboarding) {
        return this.service.setOnboarding(auth, Onboarding);
    }
    async deleteUserOnboarding(auth) {
        await this.service.deleteOnboarding(auth);
    }
    getUser({ id }) {
        return this.service.get(id);
    }
    createProfileImage(auth, fileInfo) {
        return this.service.createProfileImage(auth, fileInfo);
    }
    deleteProfileImage(auth) {
        return this.service.deleteProfileImage(auth);
    }
    async getProfileImage(res, next, { id }) {
        await sendFile(res, next, () => this.service.getProfileImage(id), this.logger);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.UserRead }),
    Endpoint({
        summary: 'Get all users',
        description: 'Retrieve a list of all users on the server.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.UserResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "searchUsers", null);
__decorate([
    Get('me'),
    Authenticated({ permission: Permission.UserRead }),
    Endpoint({
        summary: 'Get current user',
        description: 'Retrieve information about the user making the API request.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getMyUser", null);
__decorate([
    Get('me/calendar-heatmap'),
    Authenticated({ permission: Permission.UserRead }),
    Endpoint({
        summary: 'Retrieve calendar heatmap activity',
        description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
        history: new HistoryBuilder().added('v3').stable('v3'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.CalendarHeatmapResponseDto }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CalendarHeatmapDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getMyCalendarHeatmap", null);
__decorate([
    Put('me'),
    Authenticated({ permission: Permission.UserUpdate }),
    Endpoint({
        summary: 'Update current user',
        description: 'Update the current user making the API request.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UserUpdateMeDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateMyUser", null);
__decorate([
    Patch('me'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.UserUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UserUpdateMeDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateMyUserV3", null);
__decorate([
    Get('me/preferences'),
    Authenticated({ permission: Permission.UserPreferenceRead }),
    Endpoint({
        summary: 'Get my preferences',
        description: 'Retrieve the preferences for the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_3.UserPreferencesResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getMyPreferences", null);
__decorate([
    Put('me/preferences'),
    Authenticated({ permission: Permission.UserPreferenceUpdate }),
    Endpoint({
        summary: 'Update my preferences',
        description: 'Update the preferences of the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_3.UserPreferencesResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UserPreferencesUpdateDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateMyPreferences", null);
__decorate([
    Patch('me/preferences'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.UserPreferenceUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_3.UserPreferencesResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UserPreferencesUpdateDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateMyPreferencesV3", null);
__decorate([
    Get('me/license'),
    Authenticated({ permission: Permission.UserLicenseRead }),
    Endpoint({
        summary: 'Retrieve user product key',
        description: 'Retrieve information about whether the current user has a registered product key.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_4.LicenseResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getUserLicense", null);
__decorate([
    Put('me/license'),
    Authenticated({ permission: Permission.UserLicenseUpdate }),
    Endpoint({
        summary: 'Set user product key',
        description: 'Register a product key for the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_4.LicenseResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, LicenseKeyDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "setUserLicense", null);
__decorate([
    Delete('me/license'),
    Authenticated({ permission: Permission.UserLicenseDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete user product key',
        description: 'Delete the registered product key for the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "deleteUserLicense", null);
__decorate([
    Get('me/onboarding'),
    Authenticated({ permission: Permission.UserOnboardingRead }),
    Endpoint({
        summary: 'Retrieve user onboarding',
        description: 'Retrieve the onboarding status of the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_5.OnboardingResponseDto }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getUserOnboarding", null);
__decorate([
    Put('me/onboarding'),
    Authenticated({ permission: Permission.UserOnboardingUpdate }),
    Endpoint({
        summary: 'Update user onboarding',
        description: 'Update the onboarding status of the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_5.OnboardingResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, OnboardingDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "setUserOnboarding", null);
__decorate([
    Delete('me/onboarding'),
    Authenticated({ permission: Permission.UserOnboardingDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete user onboarding',
        description: 'Delete the onboarding status of the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "deleteUserOnboarding", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.UserRead }),
    Endpoint({
        summary: 'Retrieve a user',
        description: 'Retrieve a specific user by their ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserResponseDto }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getUser", null);
__decorate([
    Post('profile-image'),
    Authenticated({ permission: Permission.UserProfileImageUpdate }),
    UseInterceptors(FileUploadInterceptor),
    ApiConsumes('multipart/form-data'),
    ApiBody({ description: 'A new avatar for the user', type: CreateProfileImageDto }),
    Endpoint({
        summary: 'Create user profile image',
        description: 'Upload and set a new profile image for the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_6.CreateProfileImageResponseDto }),
    __param(0, Auth()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "createProfileImage", null);
__decorate([
    Delete('profile-image'),
    Authenticated({ permission: Permission.UserProfileImageDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete user profile image',
        description: 'Delete the profile image of the current user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "deleteProfileImage", null);
__decorate([
    Get(':id/profile-image'),
    FileResponse(),
    Authenticated({ permission: Permission.UserProfileImageRead }),
    Endpoint({
        summary: 'Retrieve user profile image',
        description: 'Retrieve the profile image file for a user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Res()),
    __param(1, Next()),
    __param(2, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Function, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getProfileImage", null);
UserController = __decorate([
    ApiTags(ApiTag.Users),
    Controller(RouteKey.User),
    __metadata("design:paramtypes", [UserService,
        LoggingRepository])
], UserController);
export { UserController };
//# sourceMappingURL=user.controller.js.map
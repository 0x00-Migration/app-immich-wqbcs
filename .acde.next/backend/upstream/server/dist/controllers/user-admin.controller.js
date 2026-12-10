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
import * as openapi_import_3 from "../dtos/session.dto.js";
import * as openapi_import_4 from "../dtos/asset.dto.js";
import * as openapi_import_5 from "../dtos/user-preferences.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { AssetStatsDto } from "../dtos/asset.dto.js";
import { CalendarHeatmapDto } from "../dtos/calendar-heatmap.dto.js";
import { UserPreferencesUpdateDto } from "../dtos/user-preferences.dto.js";
import { UserAdminCreateDto, UserAdminDeleteDto, UserAdminSearchDto, UserAdminUpdateDto, } from "../dtos/user.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { UserAdminService } from "../services/user-admin.service.js";
import { UUIDParamDto } from "../validation.js";
let UserAdminController = class UserAdminController {
    service;
    constructor(service) {
        this.service = service;
    }
    searchUsersAdmin(auth, dto) {
        return this.service.search(auth, dto);
    }
    createUserAdmin(createUserDto) {
        return this.service.create(createUserDto);
    }
    getUserAdmin(auth, { id }) {
        return this.service.get(auth, id);
    }
    updateUserAdmin(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateUserAdminV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteUserAdmin(auth, { id }, dto) {
        return this.service.delete(auth, id, dto);
    }
    getUserCalendarHeatmapAdmin(auth, { id }, dto) {
        return this.service.getCalendarHeatmap(auth, id, dto);
    }
    getUserSessionsAdmin(auth, { id }) {
        return this.service.getSessions(auth, id);
    }
    getUserStatisticsAdmin(auth, { id }, dto) {
        return this.service.getStatistics(auth, id, dto);
    }
    getUserPreferencesAdmin(auth, { id }) {
        return this.service.getPreferences(auth, id);
    }
    updateUserPreferencesAdmin(auth, { id }, dto) {
        return this.service.updatePreferences(auth, id, dto);
    }
    updateUserPreferencesAdminV3(auth, { id }, dto) {
        return this.service.updatePreferences(auth, id, dto);
    }
    restoreUserAdmin(auth, { id }) {
        return this.service.restore(auth, id);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.AdminUserRead, admin: true }),
    Endpoint({
        summary: 'Search users',
        description: 'Search for users.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.UserAdminResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UserAdminSearchDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "searchUsersAdmin", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.AdminUserCreate, admin: true }),
    Endpoint({
        summary: 'Create a user',
        description: 'Create a new user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UserAdminCreateDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "createUserAdmin", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.AdminUserRead, admin: true }),
    Endpoint({
        summary: 'Retrieve a user',
        description: 'Retrieve  a specific user by their ID.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "getUserAdmin", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.AdminUserUpdate, admin: true }),
    Endpoint({
        summary: 'Update a user',
        description: 'Update an existing user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UserAdminUpdateDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "updateUserAdmin", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.AdminUserUpdate, admin: true }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UserAdminUpdateDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "updateUserAdminV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.AdminUserDelete, admin: true }),
    Endpoint({
        summary: 'Delete a user',
        description: 'Delete a user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UserAdminDeleteDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "deleteUserAdmin", null);
__decorate([
    Get(':id/calendar-heatmap'),
    Authenticated({ permission: Permission.AdminUserRead, admin: true }),
    Endpoint({
        summary: 'Retrieve calendar heatmap activity',
        description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
        history: new HistoryBuilder().added('v3').stable('v3'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_2.CalendarHeatmapResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        CalendarHeatmapDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "getUserCalendarHeatmapAdmin", null);
__decorate([
    Get(':id/sessions'),
    Authenticated({ permission: Permission.AdminSessionRead, admin: true }),
    Endpoint({
        summary: 'Retrieve user sessions',
        description: 'Retrieve all sessions for a specific user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_3.SessionResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "getUserSessionsAdmin", null);
__decorate([
    Get(':id/statistics'),
    Authenticated({ permission: Permission.AdminUserRead, admin: true }),
    Endpoint({
        summary: 'Retrieve user statistics',
        description: 'Retrieve asset statistics for a specific user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_4.AssetStatsResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        AssetStatsDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "getUserStatisticsAdmin", null);
__decorate([
    Get(':id/preferences'),
    Authenticated({ permission: Permission.AdminUserRead, admin: true }),
    Endpoint({
        summary: 'Retrieve user preferences',
        description: 'Retrieve the preferences of a specific user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_5.UserPreferencesResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "getUserPreferencesAdmin", null);
__decorate([
    Put(':id/preferences'),
    Authenticated({ permission: Permission.AdminUserUpdate, admin: true }),
    Endpoint({
        summary: 'Update user preferences',
        description: 'Update the preferences of a specific user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_5.UserPreferencesResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UserPreferencesUpdateDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "updateUserPreferencesAdmin", null);
__decorate([
    Patch(':id/preferences'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.AdminUserUpdate, admin: true }),
    openapi.ApiResponse({ status: 200, type: openapi_import_5.UserPreferencesResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        UserPreferencesUpdateDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "updateUserPreferencesAdminV3", null);
__decorate([
    Post(':id/restore'),
    Authenticated({ permission: Permission.AdminUserDelete, admin: true }),
    HttpCode(HttpStatus.OK),
    Endpoint({
        summary: 'Restore a deleted user',
        description: 'Restore a previously deleted user.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.OK, type: openapi_import_1.UserAdminResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], UserAdminController.prototype, "restoreUserAdmin", null);
UserAdminController = __decorate([
    ApiTags(ApiTag.UsersAdmin),
    Controller('admin/users'),
    __metadata("design:paramtypes", [UserAdminService])
], UserAdminController);
export { UserAdminController };
//# sourceMappingURL=user-admin.controller.js.map
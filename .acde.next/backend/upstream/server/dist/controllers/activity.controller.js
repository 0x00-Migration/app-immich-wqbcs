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
import * as openapi_import_1 from "../dtos/activity.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Query, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { ActivityCreateDto, ActivityDto, ActivitySearchDto, } from "../dtos/activity.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { ActivityService } from "../services/activity.service.js";
import { UUIDParamDto } from "../validation.js";
let ActivityController = class ActivityController {
    service;
    constructor(service) {
        this.service = service;
    }
    getActivities(auth, dto) {
        return this.service.getAll(auth, dto);
    }
    async createActivity(auth, dto, res) {
        const { duplicate, value } = await this.service.create(auth, dto);
        if (duplicate) {
            res.status(HttpStatus.OK);
        }
        return value;
    }
    getActivityStatistics(auth, dto) {
        return this.service.getStatistics(auth, dto);
    }
    deleteActivity(auth, { id }) {
        return this.service.delete(auth, id);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.ActivityRead }),
    Endpoint({
        summary: 'List all activities',
        description: 'Returns a list of activities for the selected asset or album. The activities are returned in sorted order, with the oldest activities appearing first.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.ActivityResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ActivitySearchDto]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "getActivities", null);
__decorate([
    Post(),
    Authenticated({ permission: Permission.ActivityCreate }),
    Endpoint({
        summary: 'Create an activity',
        description: 'Create a like or a comment for an album, or an asset in an album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.ActivityResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __param(2, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ActivityCreateDto, Object]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "createActivity", null);
__decorate([
    Get('statistics'),
    Authenticated({ permission: Permission.ActivityStatistics }),
    Endpoint({
        summary: 'Retrieve activity statistics',
        description: 'Returns the number of likes and comments for a given album or asset in an album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ActivityStatisticsResponseDto }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ActivityDto]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "getActivityStatistics", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.ActivityDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete an activity',
        description: 'Removes a like or comment from a given album or asset in an album.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "deleteActivity", null);
ActivityController = __decorate([
    ApiTags(ApiTag.Activities),
    Controller('activities'),
    __metadata("design:paramtypes", [ActivityService])
], ActivityController);
export { ActivityController };
//# sourceMappingURL=activity.controller.js.map
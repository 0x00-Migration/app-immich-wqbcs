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
import * as openapi_import_1 from "../dtos/time-bucket.dto.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Get, Header, Query } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { TimeBucketAssetDto, TimeBucketAssetResponseDto, TimeBucketDto } from "../dtos/time-bucket.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { TimelineService } from "../services/timeline.service.js";
let TimelineController = class TimelineController {
    service;
    constructor(service) {
        this.service = service;
    }
    getTimeBuckets(auth, dto) {
        return this.service.getTimeBuckets(auth, dto);
    }
    getTimeBucket(auth, dto) {
        return this.service.getTimeBucket(auth, dto);
    }
};
__decorate([
    Get('buckets'),
    Authenticated({ permission: Permission.AssetRead, sharedLink: true }),
    Endpoint({
        summary: 'Get time buckets',
        description: 'Retrieve a list of all minimal time buckets.',
        history: new HistoryBuilder().added('v1').internal('v1'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.TimeBucketsResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, TimeBucketDto]),
    __metadata("design:returntype", void 0)
], TimelineController.prototype, "getTimeBuckets", null);
__decorate([
    Get('bucket'),
    Authenticated({ permission: Permission.AssetRead, sharedLink: true }),
    ApiOkResponse({ type: TimeBucketAssetResponseDto }),
    Header('Content-Type', 'application/json'),
    Endpoint({
        summary: 'Get time bucket',
        description: 'Retrieve a string of all asset ids in a given time bucket.',
        history: new HistoryBuilder().added('v1').internal('v1'),
    }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, TimeBucketAssetDto]),
    __metadata("design:returntype", void 0)
], TimelineController.prototype, "getTimeBucket", null);
TimelineController = __decorate([
    ApiTags(ApiTag.Timeline),
    Controller('timeline'),
    __metadata("design:paramtypes", [TimelineService])
], TimelineController);
export { TimelineController };
//# sourceMappingURL=timeline.controller.js.map
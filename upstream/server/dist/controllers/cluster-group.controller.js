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
import * as openapi_import_1 from "../dtos/cluster-group.dto.js";
import * as openapi_import_2 from "../dtos/user.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { ClusterGroupRequestCreateDto } from "../dtos/cluster-group.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { ClusterGroupService } from "../services/cluster-group.service.js";
import { UUIDParamDto } from "../validation.js";
let ClusterGroupController = class ClusterGroupController {
    service;
    constructor(service) {
        this.service = service;
    }
    getClusterGroupRequests(auth) {
        return this.service.getRequests(auth);
    }
    acceptClusterGroupRequest(auth, { id }) {
        return this.service.acceptRequest(auth, id);
    }
    deleteClusterGroupRequest(auth, { id }) {
        return this.service.deleteRequest(auth, id);
    }
    getClusterGroupRequestsForGroup(auth, { id }) {
        return this.service.getRequestsForGroup(auth, id);
    }
    getClusterGroupUsers(auth, { id }) {
        return this.service.getUsers(auth, id);
    }
    async createClusterGroupRequest(auth, { id }, dto, res) {
        const { duplicate, value } = await this.service.createRequest(auth, id, dto);
        res.status(duplicate ? HttpStatus.OK : HttpStatus.CREATED);
        return value;
    }
    clusterGroupRegeneratePeople(auth, { id }) {
        return this.service.regeneratePeople(auth, id);
    }
    leaveClusterGroup(auth, { id }) {
        return this.service.leave(auth, id);
    }
};
__decorate([
    Get('requests'),
    Authenticated({ permission: Permission.ClusterGroupRequestRead }),
    Endpoint({
        summary: 'Retrieve cluster group requests',
        description: 'Retrieve the pending requests for the current user to join a cluster group.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.ClusterGroupRequestResponseDto] }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "getClusterGroupRequests", null);
__decorate([
    Post('requests/:id/accept'),
    Authenticated({ permission: Permission.ClusterGroupRequestCreate }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Accept a cluster group request',
        description: 'Join the cluster group the request was created for.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "acceptClusterGroupRequest", null);
__decorate([
    Delete('requests/:id'),
    Authenticated({ permission: Permission.ClusterGroupRequestDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Decline a cluster group request',
        description: 'Delete a pending request to join a cluster group.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "deleteClusterGroupRequest", null);
__decorate([
    Get(':id/requests'),
    Authenticated({ permission: Permission.ClusterGroupRequestRead }),
    Endpoint({
        summary: 'Retrieve the requests sent by a cluster group',
        description: 'Retrieve the pending requests for other users to join the cluster group.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.ClusterGroupRequestResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "getClusterGroupRequestsForGroup", null);
__decorate([
    Get(':id/users'),
    Authenticated({ permission: Permission.ClusterGroupRead }),
    Endpoint({
        summary: 'Retrieve the users of a cluster group',
        description: 'Retrieve the users that are a member of the cluster group.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_2.UserResponseDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "getClusterGroupUsers", null);
__decorate([
    Put(':id/requests'),
    Authenticated({ permission: Permission.ClusterGroupRequestCreate }),
    Endpoint({
        summary: 'Create a cluster group request',
        description: 'Ask another user to join the cluster group of the current user.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.ClusterGroupRequestResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __param(3, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        ClusterGroupRequestCreateDto, Object]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "createClusterGroupRequest", null);
__decorate([
    Post(':id/regenerate-people'),
    Authenticated({ permission: Permission.ClusterGroupAdmin }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Regenerate people of users in cluster group',
        description: 'Forcefully re-run facial recognition for all faces of users in this group.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "clusterGroupRegeneratePeople", null);
__decorate([
    Post(':id/leave'),
    Authenticated({ permission: Permission.ClusterGroupLeave }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Leave a cluster group',
        description: 'Move the current user into a new cluster group of their own.',
        history: new HistoryBuilder().added('v3.2.0'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], ClusterGroupController.prototype, "leaveClusterGroup", null);
ClusterGroupController = __decorate([
    ApiTags(ApiTag.ClusterGroups),
    Controller('cluster-groups'),
    __metadata("design:paramtypes", [ClusterGroupService])
], ClusterGroupController);
export { ClusterGroupController };
//# sourceMappingURL=cluster-group.controller.js.map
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
import * as openapi from "@nestjs/swagger";
import { Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { ApiTag, Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { AuthAdminService } from "../services/auth-admin.service.js";
let AuthAdminController = class AuthAdminController {
    service;
    constructor(service) {
        this.service = service;
    }
    unlinkAllOAuthAccountsAdmin(auth) {
        return this.service.unlinkAll(auth);
    }
};
__decorate([
    Post('unlink-all'),
    Authenticated({ permission: Permission.AdminAuthUnlinkAll, admin: true }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Unlink all OAuth accounts',
        description: 'Unlinks all OAuth accounts associated with user accounts in the system.',
        history: new HistoryBuilder().added('v1').beta('v1').stable('v2'),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthAdminController.prototype, "unlinkAllOAuthAccountsAdmin", null);
AuthAdminController = __decorate([
    ApiTags(ApiTag.AuthenticationAdmin),
    Controller('admin/auth'),
    __metadata("design:paramtypes", [AuthAdminService])
], AuthAdminController);
export { AuthAdminController };
//# sourceMappingURL=auth-admin.controller.js.map
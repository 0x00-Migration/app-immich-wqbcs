var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi_import_1 from "../dtos/config.dto.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { UserConfigDto } from "../dtos/config.dto.js";
import { ApiTag, Permission } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { SystemConfigService } from "../services/system-config.service.js";
let ConfigUserController = class ConfigUserController {
    service;
    constructor(service) {
        this.service = service;
    }
    getUserConfig() {
        return this.service.getUserConfig();
    }
    getUserConfigDefaults() {
        return this.service.getUserConfigDefaults();
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.UserConfigRead }),
    Endpoint({
        summary: 'Get the configuration with user visibility',
        description: 'Retrieve the system configuration properties that are visible to logged in users.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ConfigUserController.prototype, "getUserConfig", null);
__decorate([
    Get('defaults'),
    Authenticated({ permission: Permission.UserConfigRead }),
    Endpoint({
        summary: 'Get the default configuration with user visibility',
        description: 'Retrieve the default value of the configuration properties that are visible to logged in users.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.UserConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", UserConfigDto)
], ConfigUserController.prototype, "getUserConfigDefaults", null);
ConfigUserController = __decorate([
    ApiTags(ApiTag.ConfigUser),
    Controller('config'),
    __metadata("design:paramtypes", [SystemConfigService])
], ConfigUserController);
export { ConfigUserController };
//# sourceMappingURL=config-user.controller.js.map
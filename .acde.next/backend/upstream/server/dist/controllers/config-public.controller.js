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
import { PublicConfigDto } from "../dtos/config.dto.js";
import { ApiTag } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { SystemConfigService } from "../services/system-config.service.js";
let ConfigPublicController = class ConfigPublicController {
    service;
    constructor(service) {
        this.service = service;
    }
    getPublicConfig() {
        return this.service.getPublicConfig();
    }
    getPublicConfigDefaults() {
        return this.service.getPublicConfigDefaults();
    }
};
__decorate([
    Get(),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Get the public configuration',
        description: 'Retrieve the system configuration properties that are visible to everyone.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PublicConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ConfigPublicController.prototype, "getPublicConfig", null);
__decorate([
    Get('defaults'),
    Authenticated({ public: true }),
    Endpoint({
        summary: 'Get the public configuration defaults',
        description: 'Retrieve the default value of the configuration properties that are visible to everyone.',
        history: new HistoryBuilder().added('v3.2.0').alpha('v3.2.0'),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PublicConfigDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", PublicConfigDto)
], ConfigPublicController.prototype, "getPublicConfigDefaults", null);
ConfigPublicController = __decorate([
    ApiTags(ApiTag.ConfigPublic),
    Controller('public/config'),
    __metadata("design:paramtypes", [SystemConfigService])
], ConfigPublicController);
export { ConfigPublicController };
//# sourceMappingURL=config-public.controller.js.map
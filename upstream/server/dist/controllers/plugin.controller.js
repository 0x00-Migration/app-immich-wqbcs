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
import * as openapi_import_1 from "../dtos/plugin.dto.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { PluginMethodSearchDto, PluginSearchDto, } from "../dtos/plugin.dto.js";
import { Permission } from "../enum.js";
import { Authenticated } from "../middleware/auth.guard.js";
import { PluginService } from "../services/plugin.service.js";
import { UUIDParamDto } from "../validation.js";
let PluginController = class PluginController {
    service;
    constructor(service) {
        this.service = service;
    }
    searchPlugins(dto) {
        return this.service.search(dto);
    }
    searchPluginMethods(dto) {
        return this.service.searchMethods(dto);
    }
    searchPluginTemplates() {
        return this.service.searchTemplates();
    }
    getPlugin({ id }) {
        return this.service.get(id);
    }
};
__decorate([
    Get(),
    Authenticated({ permission: Permission.PluginRead }),
    Endpoint({
        summary: 'List all plugins',
        description: 'Retrieve a list of plugins available to the authenticated user.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.PluginResponseDto] }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PluginSearchDto]),
    __metadata("design:returntype", Promise)
], PluginController.prototype, "searchPlugins", null);
__decorate([
    Get('methods'),
    Authenticated({ permission: Permission.PluginRead }),
    Endpoint({
        summary: 'Retrieve plugin methods',
        description: 'Retrieve a list of plugin methods',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.PluginMethodResponseDto] }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PluginMethodSearchDto]),
    __metadata("design:returntype", Promise)
], PluginController.prototype, "searchPluginMethods", null);
__decorate([
    Get('templates'),
    Authenticated({ permission: Permission.PluginRead }),
    Endpoint({
        summary: 'Retrieve workflow templates',
        description: 'Retrieve workflow templates provided by installed plugins',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.PluginTemplateResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PluginController.prototype, "searchPluginTemplates", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.PluginRead }),
    Endpoint({
        summary: 'Retrieve a plugin',
        description: 'Retrieve information about a specific plugin by its ID.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.PluginResponseDto }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UUIDParamDto]),
    __metadata("design:returntype", Promise)
], PluginController.prototype, "getPlugin", null);
PluginController = __decorate([
    ApiTags('Plugins'),
    Controller('plugins'),
    __metadata("design:paramtypes", [PluginService])
], PluginController);
export { PluginController };
//# sourceMappingURL=plugin.controller.js.map
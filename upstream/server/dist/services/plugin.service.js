var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapMethod, mapPlugin, mapTemplate, } from "../dtos/plugin.dto.js";
import { BaseService } from "./base.service.js";
import { isMethodCompatible } from "../utils/workflow.js";
let PluginService = class PluginService extends BaseService {
    async search(dto) {
        const plugins = await this.pluginRepository.search(dto);
        return plugins.map((plugin) => mapPlugin(plugin));
    }
    async get(id) {
        const plugin = await this.pluginRepository.get(id);
        if (!plugin) {
            throw new BadRequestException('Plugin not found');
        }
        return mapPlugin(plugin);
    }
    async searchMethods(dto) {
        const methods = await this.pluginRepository.searchMethods(dto);
        return methods
            .filter((method) => !dto.trigger || isMethodCompatible(method, dto.trigger))
            .map((method) => mapMethod(method));
    }
    async searchTemplates() {
        const plugins = await this.pluginRepository.search();
        return plugins.flatMap((plugin) => plugin.templates.map((template) => mapTemplate(plugin, template)));
    }
};
PluginService = __decorate([
    Injectable()
], PluginService);
export { PluginService };
//# sourceMappingURL=plugin.service.js.map
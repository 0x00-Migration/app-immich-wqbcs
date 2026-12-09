import { PluginMethodResponseDto, PluginMethodSearchDto, PluginResponseDto, PluginSearchDto, PluginTemplateResponseDto } from "../dtos/plugin.dto.js";
import { PluginService } from "../services/plugin.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class PluginController {
    private service;
    constructor(service: PluginService);
    searchPlugins(dto: PluginSearchDto): Promise<PluginResponseDto[]>;
    searchPluginMethods(dto: PluginMethodSearchDto): Promise<PluginMethodResponseDto[]>;
    searchPluginTemplates(): Promise<PluginTemplateResponseDto[]>;
    getPlugin({ id }: UUIDParamDto): Promise<PluginResponseDto>;
}

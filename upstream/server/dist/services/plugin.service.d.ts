import { PluginMethodResponseDto, PluginMethodSearchDto, PluginResponseDto, PluginSearchDto, PluginTemplateResponseDto } from "../dtos/plugin.dto.js";
import { BaseService } from "./base.service.js";
export declare class PluginService extends BaseService {
    search(dto: PluginSearchDto): Promise<PluginResponseDto[]>;
    get(id: string): Promise<PluginResponseDto>;
    searchMethods(dto: PluginMethodSearchDto): Promise<PluginMethodResponseDto[]>;
    searchTemplates(): Promise<PluginTemplateResponseDto[]>;
}

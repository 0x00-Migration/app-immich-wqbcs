import { AdminConfigDto, ConfigTemplateStorageOptionDto } from "../dtos/config.dto.js";
import { StorageTemplateService } from "../services/storage-template.service.js";
import { SystemConfigService } from "../services/system-config.service.js";
export declare class SystemConfigController {
    private service;
    private storageTemplateService;
    constructor(service: SystemConfigService, storageTemplateService: StorageTemplateService);
    getConfig(): Promise<AdminConfigDto>;
    getConfigDefaults(): AdminConfigDto;
    updateConfig(dto: AdminConfigDto): Promise<AdminConfigDto>;
    getStorageTemplateOptions(): ConfigTemplateStorageOptionDto;
}

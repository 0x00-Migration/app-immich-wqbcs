import { AdminConfigDto } from "../dtos/config.dto.js";
import { SystemConfigService } from "../services/system-config.service.js";
export declare class ConfigAdminController {
    private service;
    constructor(service: SystemConfigService);
    getAdminConfig(): Promise<AdminConfigDto>;
    getAdminConfigDefaults(): AdminConfigDto;
    updateAdminConfig(dto: AdminConfigDto): Promise<AdminConfigDto>;
}

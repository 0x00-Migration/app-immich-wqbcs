import { PublicConfigDto } from "../dtos/config.dto.js";
import { SystemConfigService } from "../services/system-config.service.js";
export declare class ConfigPublicController {
    private service;
    constructor(service: SystemConfigService);
    getPublicConfig(): Promise<PublicConfigDto>;
    getPublicConfigDefaults(): PublicConfigDto;
}

import { UserConfigDto } from "../dtos/config.dto.js";
import { SystemConfigService } from "../services/system-config.service.js";
export declare class ConfigUserController {
    private service;
    constructor(service: SystemConfigService);
    getUserConfig(): Promise<UserConfigDto>;
    getUserConfigDefaults(): UserConfigDto;
}

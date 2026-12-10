import { AdminConfigDto, PublicConfigDto, UserConfigDto } from "../dtos/config.dto.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
export declare class SystemConfigService extends BaseService {
    onBootstrap(): Promise<void>;
    onShutdown(): void;
    getAdminConfig(): Promise<AdminConfigDto>;
    getAdminConfigDefaults(): AdminConfigDto;
    getUserConfig(): Promise<UserConfigDto>;
    getUserConfigDefaults(): UserConfigDto;
    getPublicConfig(): Promise<PublicConfigDto>;
    getPublicConfigDefaults(): PublicConfigDto;
    onConfigInit({ newConfig: { logging, machineLearning } }: ArgOf<'ConfigInit'>): void;
    onConfigUpdate({ newConfig }: ArgOf<'ConfigUpdate'>): void;
    onConfigValidate({ newConfig, oldConfig }: ArgOf<'ConfigValidate'>): void;
    updateAdminConfig(dto: AdminConfigDto): Promise<AdminConfigDto>;
    getCustomCss(): Promise<string>;
}

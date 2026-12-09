var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { isEqual } from 'lodash-es';
import { OnEvent } from "../decorators.js";
import { defaults, mapAdminConfig, mapPublicConfig, mapUserConfig, } from "../dtos/config.dto.js";
import { BootstrapEventPriority } from "../enum.js";
import { BaseService } from "./base.service.js";
import { clearConfigCache } from "../utils/config.js";
import { toPlainObject } from "../utils/object.js";
let SystemConfigService = class SystemConfigService extends BaseService {
    async onBootstrap() {
        const config = await this.getConfig({ withCache: false });
        await this.eventRepository.emit('ConfigInit', { newConfig: config });
    }
    onShutdown() {
        this.machineLearningRepository.teardown();
    }
    async getAdminConfig() {
        const config = await this.getConfig({ withCache: false });
        return mapAdminConfig(config);
    }
    getAdminConfigDefaults() {
        return mapAdminConfig(defaults);
    }
    async getUserConfig() {
        const config = await this.getConfig({ withCache: false });
        return mapUserConfig(config);
    }
    getUserConfigDefaults() {
        return mapUserConfig(defaults);
    }
    async getPublicConfig() {
        const config = await this.getConfig({ withCache: false });
        return mapPublicConfig(config);
    }
    getPublicConfigDefaults() {
        return mapPublicConfig(defaults);
    }
    onConfigInit({ newConfig: { logging, machineLearning } }) {
        const { logLevel: envLevel } = this.configRepository.getEnv();
        const configLevel = logging.enabled && logging.level;
        const level = envLevel ?? configLevel;
        this.logger.setLogLevel(level);
        this.logger.log(`LogLevel=${level} ${envLevel ? '(set via IMMICH_LOG_LEVEL)' : '(set via system config)'}`);
        this.machineLearningRepository.setup(machineLearning);
    }
    onConfigUpdate({ newConfig }) {
        this.onConfigInit({ newConfig });
        clearConfigCache();
    }
    onConfigValidate({ newConfig, oldConfig }) {
        const { logLevel } = this.configRepository.getEnv();
        if (logLevel && !isEqual(toPlainObject(newConfig.logging), oldConfig.logging)) {
            throw new Error('Logging cannot be changed while the environment variable IMMICH_LOG_LEVEL is set.');
        }
    }
    async updateAdminConfig(dto) {
        const { configFile } = this.configRepository.getEnv();
        if (configFile) {
            throw new BadRequestException('Cannot update configuration while IMMICH_CONFIG_FILE is in use');
        }
        const oldConfig = await this.getConfig({ withCache: false });
        try {
            await this.eventRepository.emit('ConfigValidate', { newConfig: toPlainObject(dto), oldConfig });
        }
        catch (error) {
            this.logger.warn(`Unable to save system config due to a validation error: ${error}`);
            throw new BadRequestException(error instanceof Error ? error.message : error);
        }
        const newConfig = await this.updateConfig(dto);
        await this.eventRepository.emit('ConfigUpdate', { newConfig, oldConfig });
        return mapAdminConfig(newConfig);
    }
    async getCustomCss() {
        const { theme } = await this.getConfig({ withCache: false });
        return theme.customCss;
    }
};
__decorate([
    OnEvent({ name: 'AppBootstrap', priority: BootstrapEventPriority.SystemConfig }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SystemConfigService.prototype, "onBootstrap", null);
__decorate([
    OnEvent({ name: 'AppShutdown' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SystemConfigService.prototype, "onShutdown", null);
__decorate([
    OnEvent({ name: 'ConfigInit', priority: -100 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SystemConfigService.prototype, "onConfigInit", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate', server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SystemConfigService.prototype, "onConfigUpdate", null);
__decorate([
    OnEvent({ name: 'ConfigValidate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SystemConfigService.prototype, "onConfigValidate", null);
SystemConfigService = __decorate([
    Injectable()
], SystemConfigService);
export { SystemConfigService };
//# sourceMappingURL=system-config.service.js.map
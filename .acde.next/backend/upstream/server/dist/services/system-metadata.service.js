var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { SystemMetadataKey } from "../enum.js";
import { BaseService } from "./base.service.js";
let SystemMetadataService = class SystemMetadataService extends BaseService {
    async getAdminOnboarding() {
        const value = await this.systemMetadataRepository.get(SystemMetadataKey.AdminOnboarding);
        return { isOnboarded: false, ...value };
    }
    async updateAdminOnboarding(dto) {
        await this.systemMetadataRepository.set(SystemMetadataKey.AdminOnboarding, {
            isOnboarded: dto.isOnboarded,
        });
    }
    async getReverseGeocodingState() {
        const value = await this.systemMetadataRepository.get(SystemMetadataKey.ReverseGeocodingState);
        return { lastUpdate: null, lastImportFileName: null, ...value };
    }
    async getVersionCheckState() {
        const value = await this.systemMetadataRepository.get(SystemMetadataKey.VersionCheckState);
        return { checkedAt: null, releaseVersion: null, ...value };
    }
};
SystemMetadataService = __decorate([
    Injectable()
], SystemMetadataService);
export { SystemMetadataService };
//# sourceMappingURL=system-metadata.service.js.map
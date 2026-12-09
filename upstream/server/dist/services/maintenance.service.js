var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { OnEvent } from "../decorators.js";
import { MaintenanceAction, SystemMetadataKey } from "../enum.js";
import { BaseService } from "./base.service.js";
import { createMaintenanceLoginUrl, detectPriorInstall, generateMaintenanceSecret, signMaintenanceJwt, } from "../utils/maintenance.js";
import { getExternalDomain } from "../utils/misc.js";
let MaintenanceService = class MaintenanceService extends BaseService {
    getMaintenanceMode() {
        return this.systemMetadataRepository
            .get(SystemMetadataKey.MaintenanceMode)
            .then((state) => state ?? { isMaintenanceMode: false });
    }
    getMaintenanceStatus() {
        return {
            active: false,
            action: MaintenanceAction.End,
        };
    }
    detectPriorInstall() {
        return detectPriorInstall(this.storageRepository);
    }
    async startMaintenance(action, username) {
        const secret = generateMaintenanceSecret();
        await this.systemMetadataRepository.set(SystemMetadataKey.MaintenanceMode, {
            isMaintenanceMode: true,
            secret,
            action,
        });
        await this.eventRepository.emit('AppRestart', { isMaintenanceMode: true });
        return {
            jwt: await signMaintenanceJwt(secret, {
                username,
            }),
        };
    }
    async startRestoreFlow() {
        return this.startMaintenance({
            action: MaintenanceAction.SelectDatabaseRestore,
        }, 'admin');
    }
    onRestart(event, ack) {
        this.logger.log(`Restarting due to event... ${JSON.stringify(event)}`);
        ack?.('ok');
        this.appRepository.exitApp();
    }
    async createLoginUrl(auth, secret) {
        const { server } = await this.getConfig({ withCache: true });
        const baseUrl = getExternalDomain(server);
        if (!secret) {
            const state = await this.getMaintenanceMode();
            if (!state.isMaintenanceMode) {
                throw new Error('Not in maintenance mode');
            }
            secret = state.secret;
        }
        return await createMaintenanceLoginUrl(baseUrl, auth, secret);
    }
};
__decorate([
    OnEvent({ name: 'AppRestart', server: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Function]),
    __metadata("design:returntype", void 0)
], MaintenanceService.prototype, "onRestart", null);
MaintenanceService = __decorate([
    Injectable()
], MaintenanceService);
export { MaintenanceService };
//# sourceMappingURL=maintenance.service.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MaintenanceAuthGuard_1;
import { controllers as futoBackupsControllers } from '@futo-org/backups-orchestrator-api';
import { Injectable, SetMetadata, applyDecorators } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { MetadataKey } from "../enum.js";
import { MaintenanceWorkerService } from "./maintenance-worker.service.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
export const MaintenanceRoute = (options = {}) => {
    const decorators = [SetMetadata(MetadataKey.AuthRoute, options)];
    return applyDecorators(...decorators);
};
let MaintenanceAuthGuard = MaintenanceAuthGuard_1 = class MaintenanceAuthGuard {
    logger;
    reflector;
    service;
    constructor(logger, reflector, service) {
        this.logger = logger;
        this.reflector = reflector;
        this.service = service;
        this.logger.setContext(MaintenanceAuthGuard_1.name);
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const targets = [context.getHandler()];
        const options = this.reflector.getAllAndOverride(MetadataKey.AuthRoute, targets);
        const isFutoBackupsRoute = futoBackupsControllers.includes(context.getClass());
        if (!options && !isFutoBackupsRoute) {
            return true;
        }
        request.auth = await this.service.authenticate(request.headers);
        return true;
    }
};
MaintenanceAuthGuard = MaintenanceAuthGuard_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository,
        Reflector,
        MaintenanceWorkerService])
], MaintenanceAuthGuard);
export { MaintenanceAuthGuard };
//# sourceMappingURL=maintenance-auth.guard.js.map
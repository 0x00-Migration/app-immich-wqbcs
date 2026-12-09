import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { MaintenanceAuthDto } from "../dtos/maintenance.dto.js";
import { MaintenanceWorkerService } from "./maintenance-worker.service.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
export declare const MaintenanceRoute: (options?: {}) => MethodDecorator;
export interface MaintenanceAuthRequest extends Request {
    auth?: MaintenanceAuthDto;
}
export declare class MaintenanceAuthGuard implements CanActivate {
    private logger;
    private reflector;
    private service;
    constructor(logger: LoggingRepository, reflector: Reflector, service: MaintenanceWorkerService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}

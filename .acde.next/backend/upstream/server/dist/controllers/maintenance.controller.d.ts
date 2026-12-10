import type { Response } from 'express';
import type { AuthDto } from "../dtos/auth.dto.js";
import { MaintenanceAuthDto, MaintenanceDetectInstallResponseDto, MaintenanceLoginDto, MaintenanceStatusResponseDto, SetMaintenanceModeDto } from "../dtos/maintenance.dto.js";
import type { LoginDetails } from "../services/auth.service.js";
import { MaintenanceService } from "../services/maintenance.service.js";
export declare class MaintenanceController {
    private service;
    constructor(service: MaintenanceService);
    getMaintenanceStatus(): MaintenanceStatusResponseDto;
    detectPriorInstall(): Promise<MaintenanceDetectInstallResponseDto>;
    maintenanceLogin(_dto: MaintenanceLoginDto): MaintenanceAuthDto;
    setMaintenanceMode(auth: AuthDto, dto: SetMaintenanceModeDto, loginDetails: LoginDetails, res: Response): Promise<void>;
}

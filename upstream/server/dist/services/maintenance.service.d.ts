import { MaintenanceAuthDto, MaintenanceDetectInstallResponseDto, MaintenanceStatusResponseDto, SetMaintenanceModeDto } from "../dtos/maintenance.dto.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
import type { MaintenanceModeState } from "../types.js";
export declare class MaintenanceService extends BaseService {
    getMaintenanceMode(): Promise<MaintenanceModeState>;
    getMaintenanceStatus(): MaintenanceStatusResponseDto;
    detectPriorInstall(): Promise<MaintenanceDetectInstallResponseDto>;
    startMaintenance(action: SetMaintenanceModeDto, username: string): Promise<{
        jwt: string;
    }>;
    startRestoreFlow(): Promise<{
        jwt: string;
    }>;
    onRestart(event: ArgOf<'AppRestart'>, ack?: (ok: 'ok') => void): void;
    createLoginUrl(auth: MaintenanceAuthDto, secret?: string): Promise<string>;
}

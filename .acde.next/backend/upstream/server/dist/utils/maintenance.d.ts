import { MaintenanceAuthDto, MaintenanceDetectInstallResponseDto } from "../dtos/maintenance.dto.js";
import { StorageRepository } from "../repositories/storage.repository.js";
export declare function createMaintenanceLoginUrl(baseUrl: string, auth: MaintenanceAuthDto, secret: string): Promise<string>;
export declare function signMaintenanceJwt(secret: string, data: MaintenanceAuthDto): Promise<string>;
export declare function generateMaintenanceSecret(): string;
export declare function detectPriorInstall(storageRepository: StorageRepository): Promise<MaintenanceDetectInstallResponseDto>;

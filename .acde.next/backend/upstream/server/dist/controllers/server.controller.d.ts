import { LicenseKeyDto, LicenseResponseDto } from "../dtos/license.dto.js";
import { ServerAboutResponseDto, ServerApkLinksDto, ServerConfigDto, ServerFeaturesDto, ServerMediaTypesResponseDto, ServerPingResponse, ServerStatsResponseDto, ServerStorageResponseDto, ServerVersionHistoryResponseDto, ServerVersionResponseDto } from "../dtos/server.dto.js";
import { VersionCheckStateResponseDto } from "../dtos/system-metadata.dto.js";
import { ServerService } from "../services/server.service.js";
import { SystemMetadataService } from "../services/system-metadata.service.js";
import { VersionService } from "../services/version.service.js";
export declare class ServerController {
    private service;
    private systemMetadataService;
    private versionService;
    constructor(service: ServerService, systemMetadataService: SystemMetadataService, versionService: VersionService);
    getAboutInfo(): Promise<ServerAboutResponseDto>;
    getApkLinks(): ServerApkLinksDto;
    getStorage(): Promise<ServerStorageResponseDto>;
    pingServer(): ServerPingResponse;
    getServerVersion(): ServerVersionResponseDto;
    getVersionHistory(): Promise<ServerVersionHistoryResponseDto[]>;
    getServerFeatures(): Promise<ServerFeaturesDto>;
    getServerConfig(): Promise<ServerConfigDto>;
    getServerStatistics(): Promise<ServerStatsResponseDto>;
    getSupportedMediaTypes(): ServerMediaTypesResponseDto;
    getServerLicense(): Promise<LicenseResponseDto>;
    setServerLicense(license: LicenseKeyDto): Promise<LicenseResponseDto>;
    deleteServerLicense(): Promise<void>;
    getVersionCheck(): Promise<VersionCheckStateResponseDto>;
}

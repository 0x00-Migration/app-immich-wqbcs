import { AdminOnboardingResponseDto, AdminOnboardingUpdateDto, ReverseGeocodingStateResponseDto, VersionCheckStateResponseDto } from "../dtos/system-metadata.dto.js";
import { BaseService } from "./base.service.js";
export declare class SystemMetadataService extends BaseService {
    getAdminOnboarding(): Promise<AdminOnboardingResponseDto>;
    updateAdminOnboarding(dto: AdminOnboardingUpdateDto): Promise<void>;
    getReverseGeocodingState(): Promise<ReverseGeocodingStateResponseDto>;
    getVersionCheckState(): Promise<VersionCheckStateResponseDto>;
}

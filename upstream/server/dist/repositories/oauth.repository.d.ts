import { type UserInfoResponse } from 'openid-client';
import { SystemConfig } from "../dtos/config.dto.js";
import { LoggingRepository } from "./logging.repository.js";
export type OAuthConfig = Pick<SystemConfig['oauth'], 'defaultStorageQuota' | 'storageLabelClaim' | 'storageQuotaClaim' | 'roleClaim' | 'clientId' | 'clientSecret' | 'issuerUrl' | 'accountManagementUrl' | 'endSessionEndpoint' | 'mobileOverrideEnabled' | 'mobileRedirectUri' | 'profileSigningAlgorithm' | 'prompt' | 'scope' | 'signingAlgorithm' | 'tokenEndpointAuthMethod' | 'timeout' | 'allowInsecureRequests'>;
export type OAuthRawProfile = UserInfoResponse;
export declare class OAuthRepository {
    private logger;
    constructor(logger: LoggingRepository);
    authorize(config: OAuthConfig, redirectUrl: string, state?: string, codeChallenge?: string): Promise<{
        url: string;
        state: string;
        codeVerifier: string | null;
    }>;
    getLogoutEndpoint(config: OAuthConfig): Promise<string | undefined>;
    getProfileAndOAuthSid(config: OAuthConfig, url: string, expectedState: string, codeVerifier: string): Promise<{
        rawProfile: OAuthRawProfile;
        sid?: string;
        idToken?: string;
    }>;
    getProfilePicture(url: string): Promise<ArrayBuffer>;
    private jwksClients;
    validateLogoutToken(config: OAuthConfig, logoutToken: string): Promise<{
        sub?: string;
        sid?: string;
    } | null>;
    private getClient;
    private getTokenAuthMethod;
}

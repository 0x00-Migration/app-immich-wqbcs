import { schemaDiff } from '@immich/sql-tools';
import { UserAdminResponseDto } from "../dtos/user.dto.js";
import { BaseService } from "./base.service.js";
export type SchemaReport = {
    migrations: MigrationStatus[];
    drift: ReturnType<typeof schemaDiff>;
};
type MigrationStatus = {
    name: string;
    status: 'applied' | 'missing' | 'deleted';
};
export declare class CliService extends BaseService {
    schemaReport(): Promise<SchemaReport>;
    listUsers(): Promise<UserAdminResponseDto[]>;
    resetAdminPassword(ask: (admin: UserAdminResponseDto) => Promise<{
        newPassword: string | undefined;
        invalidateSessions: boolean;
    }>): Promise<{
        admin: {
            id: string;
            createdAt: Date;
            name: string;
            updatedAt: Date;
            clusterGroupId: string;
            email: string;
            deletedAt: Date | null;
            status: import("../enum.js").UserStatus;
            avatarColor: import("../enum.js").UserAvatarColor | null;
            profileImagePath: string;
            profileChangedAt: Date;
            isAdmin: boolean;
            oauthId: string | null;
            shouldChangePassword: boolean;
            storageLabel: string | null;
            quotaSizeInBytes: number | null;
            quotaUsageInBytes: number;
            metadata: {
                key: import("../enum.js").UserMetadataKey;
                value: {
                    albums?: {
                        defaultAssetOrder?: import("../enum.js").AssetOrder | undefined;
                    } | undefined;
                    folders?: {
                        enabled?: boolean | undefined;
                        sidebarWeb?: boolean | undefined;
                    } | undefined;
                    memories?: {
                        enabled?: boolean | undefined;
                        duration?: number | undefined;
                        sidebarWeb?: boolean | undefined;
                    } | undefined;
                    people?: {
                        enabled?: boolean | undefined;
                        sidebarWeb?: boolean | undefined;
                        minimumFaces?: number | undefined;
                        updateStrategy?: import("../enum.js").PersonUpdateStrategy | undefined;
                    } | undefined;
                    ratings?: {
                        enabled?: boolean | undefined;
                    } | undefined;
                    sharedLinks?: {
                        enabled?: boolean | undefined;
                        sidebarWeb?: boolean | undefined;
                    } | undefined;
                    tags?: {
                        enabled?: boolean | undefined;
                        sidebarWeb?: boolean | undefined;
                    } | undefined;
                    emailNotifications?: {
                        enabled?: boolean | undefined;
                        albumInvite?: boolean | undefined;
                        albumUpdate?: boolean | undefined;
                    } | undefined;
                    download?: {
                        archiveSize?: number | undefined;
                        includeEmbeddedVideos?: boolean | undefined;
                    } | undefined;
                    purchase?: {
                        showSupportBadge?: boolean | undefined;
                        hideBuyButtonUntil?: string | undefined;
                    } | undefined;
                    cast?: {
                        gCastEnabled?: boolean | undefined;
                    } | undefined;
                    recentlyAdded?: {
                        sidebarWeb?: boolean | undefined;
                    } | undefined;
                } | {
                    licenseKey: string;
                    activationKey: string;
                    activatedAt: string;
                } | {
                    isOnboarded: boolean;
                };
            }[];
        };
        password: string;
        provided: boolean;
    }>;
    disablePasswordLogin(): Promise<void>;
    enablePasswordLogin(): Promise<void>;
    disableMaintenanceMode(): Promise<{
        alreadyDisabled: boolean;
    }>;
    enableMaintenanceMode(): Promise<{
        authUrl: string;
        alreadyEnabled: boolean;
    }>;
    grantAdminAccess(email: string): Promise<void>;
    revokeAdminAccess(email: string): Promise<void>;
    disableOAuthLogin(): Promise<void>;
    enableOAuthLogin(): Promise<void>;
    getSampleFilePaths(): Promise<string[]>;
    migrateFilePaths({ oldValue, newValue, confirm, }: {
        oldValue: string;
        newValue: string;
        confirm: (data: {
            sourceFolder: string;
            targetFolder: string;
        }) => Promise<boolean>;
    }): Promise<boolean>;
    cleanup(): Promise<void>;
}
export {};

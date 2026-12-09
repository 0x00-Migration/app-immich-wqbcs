import { type Insertable, type Kysely, type Updateable } from 'kysely';
import { DateTime } from 'luxon';
import { UserStatus } from "../enum.js";
import { DB } from "../schema/index.js";
import { UserTable } from "../schema/tables/user.table.js";
import type { UserMetadata, UserMetadataItem } from "../types.js";
export interface UserListFilter {
    id?: string;
    withDeleted?: boolean;
}
export interface UserStatsQueryResponse {
    userId: string;
    userName: string;
    photos: number;
    videos: number;
    usage: number;
    usagePhotos: number;
    usageVideos: number;
    quotaSizeInBytes: number | null;
}
export interface UserFindOptions {
    withDeleted?: boolean;
}
export declare class UserRepository {
    private db;
    constructor(db: Kysely<DB>);
    get(userId: string, options: UserFindOptions): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
    } | undefined>;
    getMetadata(userId: string): Promise<UserMetadataItem[]>;
    getAdmin(): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
    } | undefined>;
    getFileSamples(): Promise<{
        id: string;
        profileImagePath: string;
    }[]>;
    hasAdmin(): Promise<boolean>;
    getForPinCode(id: string): Promise<{
        password: string | null;
        pinCode: string | null;
    }>;
    getForChangePassword(id: string): Promise<{
        id: string;
        password: string | null;
    }>;
    getByEmail(email: string, options?: {
        withPassword?: boolean;
    }): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
        password?: string | null | undefined;
    } | undefined>;
    getByStorageLabel(storageLabel: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
        avatarColor: import("../enum.js").UserAvatarColor | null;
        profileImagePath: string;
        profileChangedAt: Date;
        isAdmin: boolean;
        oauthId: string | null;
        shouldChangePassword: boolean;
        storageLabel: string | null;
        quotaSizeInBytes: number | null;
        quotaUsageInBytes: number;
    } | undefined>;
    getByOAuthId(oauthId: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
    } | undefined>;
    getDeletedAfter(target: DateTime): Promise<{
        id: string;
    }[]>;
    getList({ id, withDeleted }?: UserListFilter): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
    }[]>;
    create(dto: Insertable<UserTable>): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
    }>;
    update(id: string, dto: Updateable<UserTable>): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
    }>;
    updateAll(dto: Updateable<UserTable>): Promise<void>;
    restore(id: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        clusterGroupId: string;
        email: string;
        deletedAt: Date | null;
        status: UserStatus;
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
    }>;
    upsertMetadata<T extends keyof UserMetadata>(id: string, { key, value }: {
        key: T;
        value: UserMetadata[T];
    }): Promise<void>;
    deleteMetadata<T extends keyof UserMetadata>(id: string, key: T): Promise<void>;
    delete(user: {
        id: string;
    }, hard?: boolean): Promise<import("kysely").UpdateResult[]> | Promise<import("kysely").DeleteResult[]>;
    getUserStats(): Promise<{
        quotaSizeInBytes: number | null;
        userId: string;
        userName: string;
        photos: number;
        videos: number;
        usage: number;
        usagePhotos: number;
        usageVideos: number;
    }[]>;
    getCount(): Promise<number>;
    updateUsage(id: string, delta: number): Promise<void>;
    syncUsage(id?: string): Promise<void>;
}

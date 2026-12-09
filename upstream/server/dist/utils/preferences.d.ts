import { UserPreferencesUpdateDto } from "../dtos/user-preferences.dto.js";
import { AssetOrder, PersonUpdateStrategy } from "../enum.js";
import type { UserMetadataItem, UserPreferences } from "../types.js";
export declare const getPreferences: (metadata: UserMetadataItem[]) => UserPreferences;
export declare const getPreferencesPartial: (newPreferences: UserPreferences) => {
    albums?: {
        defaultAssetOrder?: AssetOrder | undefined;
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
        updateStrategy?: PersonUpdateStrategy | undefined;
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
};
export declare const mergePreferences: (preferences: UserPreferences, dto: UserPreferencesUpdateDto) => UserPreferences;

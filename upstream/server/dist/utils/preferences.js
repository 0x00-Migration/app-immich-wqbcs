import { get, isEqual, set } from 'lodash-es';
import { AssetOrder, PersonUpdateStrategy, UserMetadataKey } from "../enum.js";
import { HumanReadableSize } from "./bytes.js";
import { getKeysDeep } from "./misc.js";
const getDefaultPreferences = () => {
    return {
        albums: {
            defaultAssetOrder: AssetOrder.Desc,
        },
        folders: {
            enabled: false,
            sidebarWeb: false,
        },
        memories: {
            enabled: true,
            duration: 5,
            sidebarWeb: false,
        },
        people: {
            enabled: true,
            sidebarWeb: false,
            minimumFaces: 3,
            updateStrategy: PersonUpdateStrategy.Everyone,
        },
        sharedLinks: {
            enabled: true,
            sidebarWeb: false,
        },
        ratings: {
            enabled: false,
        },
        tags: {
            enabled: false,
            sidebarWeb: false,
        },
        emailNotifications: {
            enabled: true,
            albumInvite: true,
            albumUpdate: true,
        },
        download: {
            archiveSize: HumanReadableSize.GiB * 4,
            includeEmbeddedVideos: false,
        },
        purchase: {
            showSupportBadge: true,
            hideBuyButtonUntil: new Date(2022, 1, 12).toISOString(),
        },
        cast: {
            gCastEnabled: false,
        },
        recentlyAdded: {
            sidebarWeb: false,
        },
    };
};
export const getPreferences = (metadata) => {
    const preferences = getDefaultPreferences();
    const item = metadata.find(({ key }) => key === UserMetadataKey.Preferences);
    const partial = item?.value || {};
    for (const property of getKeysDeep(partial)) {
        set(preferences, property, get(partial, property));
    }
    return preferences;
};
export const getPreferencesPartial = (newPreferences) => {
    const defaultPreferences = getDefaultPreferences();
    const partial = {};
    for (const property of getKeysDeep(defaultPreferences)) {
        const newValue = get(newPreferences, property);
        const isEmpty = [undefined, null, ''].includes(newValue);
        const defaultValue = get(defaultPreferences, property);
        const equal = newValue === defaultValue || isEqual(newValue, defaultValue);
        if (isEmpty || equal) {
            continue;
        }
        set(partial, property, newValue);
    }
    return partial;
};
export const mergePreferences = (preferences, dto) => {
    for (const key of getKeysDeep(dto)) {
        set(preferences, key, get(dto, key));
    }
    return preferences;
};
//# sourceMappingURL=preferences.js.map
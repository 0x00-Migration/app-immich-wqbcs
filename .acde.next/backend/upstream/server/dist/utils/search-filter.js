import { AssetVisibility } from "../enum.js";
import { requireElevatedPermission } from "./access.js";
const filterBranches = (filter) => [filter, ...(filter.or ?? [])];
const canMatch = (condition, value) => {
    const { eq, ne, in: anyOf, notIn, ...unhandled } = condition;
    void unhandled;
    return ((eq === undefined || eq === value) &&
        (ne === undefined || ne !== value) &&
        (anyOf === undefined || anyOf.includes(value)) &&
        (notIn === undefined || !notIn.includes(value)));
};
const decidingConditions = (filter, field) => {
    if (filter[field] !== undefined) {
        return [filter[field]];
    }
    return filterBranches(filter)
        .map((branch) => branch[field])
        .filter((condition) => condition !== undefined);
};
export const applyLockedVisibilityPolicy = (auth, filter) => {
    if (auth.session?.hasElevatedPermission) {
        return filter;
    }
    if (decidingConditions(filter, 'visibility').some((condition) => canMatch(condition, AssetVisibility.Locked))) {
        requireElevatedPermission(auth);
    }
    if (filter.visibility !== undefined) {
        return filter;
    }
    return { ...filter, visibility: { ne: AssetVisibility.Locked } };
};
export const collectFilterIds = (filter, field) => {
    const ids = new Set();
    for (const branch of filterBranches(filter)) {
        for (const operator of ['any', 'all', 'none']) {
            for (const id of branch[field]?.[operator] ?? []) {
                ids.add(id);
            }
        }
    }
    return [...ids];
};
//# sourceMappingURL=search-filter.js.map
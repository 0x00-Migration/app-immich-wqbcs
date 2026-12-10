export const getExifCount = (asset) => {
    return Object.values(asset.exifInfo ?? {}).filter(Boolean).length;
};
export const suggestDuplicate = (assets) => {
    if (assets.length === 0) {
        return undefined;
    }
    let duplicateAssets = [...assets].toSorted((a, b) => (a.exifInfo?.fileSizeInByte ?? 0) - (b.exifInfo?.fileSizeInByte ?? 0));
    const largestFileSize = duplicateAssets.at(-1)?.exifInfo?.fileSizeInByte ?? 0;
    duplicateAssets = duplicateAssets.filter((asset) => (asset.exifInfo?.fileSizeInByte ?? 0) === largestFileSize);
    if (duplicateAssets.length >= 2) {
        duplicateAssets = duplicateAssets.toSorted((a, b) => getExifCount(a) - getExifCount(b));
    }
    return duplicateAssets.at(-1);
};
export const suggestDuplicateKeepAssetIds = (assets) => {
    const suggested = suggestDuplicate(assets);
    return suggested ? [suggested.id] : [];
};
//# sourceMappingURL=duplicate.js.map
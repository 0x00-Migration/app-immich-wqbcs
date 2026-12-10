import { AssetType } from "../enum.js";
import { getFilenameExtension } from "./file.js";
const raw = {
    '.3fr': ['image/3fr', 'image/x-hasselblad-3fr'],
    '.ari': ['image/ari', 'image/x-arriflex-ari'],
    '.arw': ['image/arw', 'image/x-sony-arw'],
    '.cap': ['image/cap', 'image/x-phaseone-cap'],
    '.cin': ['image/cin', 'image/x-phantom-cin'],
    '.cr2': ['image/cr2', 'image/x-canon-cr2'],
    '.cr3': ['image/cr3', 'image/x-canon-cr3'],
    '.crw': ['image/crw', 'image/x-canon-crw'],
    '.dcr': ['image/dcr', 'image/x-kodak-dcr'],
    '.dng': ['image/dng', 'image/x-adobe-dng'],
    '.erf': ['image/erf', 'image/x-epson-erf'],
    '.fff': ['image/fff', 'image/x-hasselblad-fff'],
    '.iiq': ['image/iiq', 'image/x-phaseone-iiq'],
    '.k25': ['image/k25', 'image/x-kodak-k25'],
    '.kdc': ['image/kdc', 'image/x-kodak-kdc'],
    '.mrw': ['image/mrw', 'image/x-minolta-mrw'],
    '.nef': ['image/nef', 'image/x-nikon-nef'],
    '.nrw': ['image/nrw', 'image/x-nikon-nrw'],
    '.orf': ['image/orf', 'image/x-olympus-orf'],
    '.ori': ['image/ori', 'image/x-olympus-ori'],
    '.pef': ['image/pef', 'image/x-pentax-pef'],
    '.psd': ['image/psd', 'image/vnd.adobe.photoshop'],
    '.raf': ['image/raf', 'image/x-fuji-raf'],
    '.raw': ['image/raw', 'image/x-panasonic-raw'],
    '.rw2': ['image/rw2', 'image/x-panasonic-rw2'],
    '.rwl': ['image/rwl', 'image/x-leica-rwl'],
    '.sr2': ['image/sr2', 'image/x-sony-sr2'],
    '.srf': ['image/srf', 'image/x-sony-srf'],
    '.srw': ['image/srw', 'image/x-samsung-srw'],
    '.x3f': ['image/x3f', 'image/x-sigma-x3f'],
};
const webSupportedImage = {
    '.avif': ['image/avif'],
    '.bmp': ['image/bmp'],
    '.gif': ['image/gif'],
    '.jfif': ['image/jpeg'],
    '.jpeg': ['image/jpeg'],
    '.jpg': ['image/jpeg'],
    '.png': ['image/png', 'image/apng'],
    '.webp': ['image/webp'],
};
const webUnsupportedImage = {
    ...raw,
    '.heic': ['image/heic'],
    '.heif': ['image/heif'],
    '.hif': ['image/heif'],
    '.insp': ['image/jpeg'],
    '.jp2': ['image/jp2'],
    '.jpe': ['image/jpeg'],
    '.jxl': ['image/jxl'],
    '.mpo': ['image/jpeg'],
    '.svg': ['image/svg'],
    '.tif': ['image/tiff'],
    '.tiff': ['image/tiff'],
};
const image = {
    ...webSupportedImage,
    ...webUnsupportedImage,
};
const possiblyAnimatedImageExtensions = new Set(['.avif', '.gif', '.heic', '.heif', '.jxl', '.png', '.webp']);
const possiblyAnimatedImage = Object.fromEntries(Object.entries(image).filter(([key]) => possiblyAnimatedImageExtensions.has(key)));
const heifImageExtensions = new Set(['.avif', '.heic', '.heif', '.hif']);
const heifImage = Object.fromEntries(Object.entries(image).filter(([key]) => heifImageExtensions.has(key)));
const extensionOverrides = {
    'image/jpeg': '.jpg',
};
const transparentCapableExtensions = new Set([
    '.avif',
    '.bmp',
    '.gif',
    '.heic',
    '.heif',
    '.hif',
    '.jxl',
    '.png',
    '.svg',
    '.tif',
    '.tiff',
    '.webp',
]);
const profileExtensions = new Set([
    '.avif',
    '.dng',
    '.heic',
    '.heif',
    '.jfif',
    '.jpeg',
    '.jpg',
    '.png',
    '.webp',
    '.svg',
]);
const profile = Object.fromEntries(Object.entries(image).filter(([key]) => profileExtensions.has(key)));
const video = {
    '.3gp': ['video/3gpp'],
    '.3gpp': ['video/3gpp'],
    '.avi': ['video/avi', 'video/msvideo', 'video/vnd.avi', 'video/x-msvideo'],
    '.flv': ['video/x-flv'],
    '.insv': ['video/mp4'],
    '.m2t': ['video/mp2t'],
    '.m2ts': ['video/mp2t'],
    '.m4v': ['video/x-m4v'],
    '.mkv': ['video/x-matroska'],
    '.mov': ['video/quicktime'],
    '.mp4': ['video/mp4'],
    '.mpe': ['video/mpeg'],
    '.mpeg': ['video/mpeg'],
    '.mpg': ['video/mpeg'],
    '.mts': ['video/mp2t'],
    '.mxf': ['application/mxf'],
    '.ts': ['video/mp2t'],
    '.vob': ['video/mpeg'],
    '.webm': ['video/webm'],
    '.wmv': ['video/x-ms-wmv'],
};
const sidecar = {
    '.xmp': ['application/xml', 'text/xml'],
};
const types = { ...image, ...video, ...sidecar };
const isType = (filename, r) => Object.hasOwn(r, getFilenameExtension(filename).toLowerCase());
const lookup = (filename) => types[getFilenameExtension(filename).toLowerCase()]?.[0] ?? 'application/octet-stream';
const toExtension = (mimeType) => {
    return (extensionOverrides[mimeType] || Object.entries(types).find(([, mimeTypes]) => mimeTypes.includes(mimeType))?.[0]);
};
export const mimeTypes = {
    image,
    profile,
    sidecar,
    video,
    raw,
    webUnsupportedImage,
    isAsset: (filename) => isType(filename, image) || isType(filename, video),
    isImage: (filename) => isType(filename, image),
    isWebSupportedImage: (filename) => isType(filename, webSupportedImage),
    isHeifImage: (filename) => isType(filename, heifImage),
    isPossiblyAnimatedImage: (filename) => isType(filename, possiblyAnimatedImage),
    isProfile: (filename) => isType(filename, profile),
    isSidecar: (filename) => isType(filename, sidecar),
    isVideo: (filename) => isType(filename, video),
    canBeTransparent: (filename) => transparentCapableExtensions.has(getFilenameExtension(filename).toLowerCase()),
    isRaw: (filename) => isType(filename, raw),
    lookup,
    toExtension,
    assetType: (filename) => {
        const contentType = lookup(filename);
        if (contentType.startsWith('image/')) {
            return AssetType.Image;
        }
        if (contentType === 'application/mxf' || contentType.startsWith('video/')) {
            return AssetType.Video;
        }
        return AssetType.Other;
    },
    getSupportedFileExtensions: () => [...Object.keys(image), ...Object.keys(video)],
};
//# sourceMappingURL=mime-types.js.map
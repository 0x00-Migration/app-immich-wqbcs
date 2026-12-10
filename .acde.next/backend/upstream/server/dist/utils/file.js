import { NotFoundException, StreamableFile } from '@nestjs/common';
import { access, constants } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import { promisify } from 'node:util';
import { CacheControl } from "../enum.js";
import { onRouteError } from "./logger.js";
export function getFileNameWithoutExtension(path) {
    return basename(path, getFilenameExtension(path));
}
export function getFilenameExtension(path) {
    const extension = extname(path);
    if (!extension && path.startsWith('.') && !path.includes('.', 1)) {
        return path;
    }
    return extension;
}
export function getLivePhotoMotionFilename(stillName, motionName) {
    return getFileNameWithoutExtension(stillName) + getFilenameExtension(motionName);
}
export class ImmichFileResponse {
    path;
    contentType;
    cacheControl;
    fileName;
    constructor(response) {
        Object.assign(this, response);
    }
}
const cacheControlHeaders = {
    [CacheControl.PrivateWithCache]: 'private, max-age=86400, no-transform, stale-while-revalidate=2592000, stale-if-error=2592000',
    [CacheControl.PrivateWithoutCache]: 'private, no-cache, no-transform',
    [CacheControl.None]: null,
};
export const sendFile = async (res, next, handler, logger) => {
    const _sendFile = (path, options) => promisify(res.sendFile).bind(res)(path, options);
    try {
        const file = await handler();
        await access(file.path, constants.R_OK);
        const cacheControlHeader = cacheControlHeaders[file.cacheControl];
        if (cacheControlHeader) {
            res.header('Cache-Control', cacheControlHeader);
        }
        res.header('Content-Type', file.contentType);
        if (file.fileName) {
            res.header('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(file.fileName)}`);
        }
        return await _sendFile(file.path, { dotfiles: 'allow' });
    }
    catch (error) {
        const { canWrite } = onRouteError(undefined, res, error, logger);
        if (canWrite) {
            next(new NotFoundException());
        }
    }
};
export const asStreamableFile = ({ stream, type, disposition, length }) => {
    return new StreamableFile(stream, { type, disposition, length });
};
//# sourceMappingURL=file.js.map
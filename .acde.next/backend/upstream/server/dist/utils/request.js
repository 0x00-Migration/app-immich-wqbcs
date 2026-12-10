import { UAParser } from 'ua-parser-js';
export const fromChecksum = (checksum) => {
    return Buffer.from(checksum, checksum.length === 28 ? 'base64' : 'hex');
};
export const fromMaybeArray = (param) => (Array.isArray(param) ? param[0] : param);
export const getAppVersionFromUA = (ua) => ua.match(/^immich-(?:android|ios|unknown)\/(?<appVersion>.+)$/)?.groups?.appVersion ??
    ua.match(/^Immich_(?:Android|iOS|Unknown)_(?<appVersion>.+)$/)?.groups?.appVersion ??
    null;
export const getUserAgentDetails = (headers) => {
    const userAgent = UAParser(headers['user-agent']);
    const appVersion = getAppVersionFromUA(headers['user-agent'] ?? '');
    return {
        deviceType: userAgent.browser.name || userAgent.device.type || headers['devicemodel'] || '',
        deviceOS: userAgent.os.name || headers['devicetype'] || '',
        appVersion,
    };
};
//# sourceMappingURL=request.js.map
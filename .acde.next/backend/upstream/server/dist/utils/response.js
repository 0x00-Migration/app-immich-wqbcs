import { Duration } from 'luxon';
import { ImmichCookie } from "../enum.js";
export class ClientDisconnectedError extends Error {
}
export const waitForDrain = (response) => new Promise((resolve, reject) => {
    const cleanup = () => {
        response.off('drain', onDrain);
        response.off('close', onClose);
        response.off('error', onError);
    };
    const onDrain = () => {
        cleanup();
        resolve();
    };
    const onClose = () => {
        cleanup();
        reject(new ClientDisconnectedError());
    };
    const onError = (error) => {
        cleanup();
        reject(error);
    };
    response.once('drain', onDrain);
    response.once('close', onClose);
    response.once('error', onError);
    if (response.destroyed) {
        onClose();
    }
});
export const respondWithCookie = (res, body, { isSecure, values }) => {
    const defaults = {
        path: '/',
        sameSite: 'lax',
        httpOnly: true,
        secure: isSecure,
        maxAge: Duration.fromObject({ days: 400 }).toMillis(),
    };
    const cookieOptions = {
        [ImmichCookie.AuthType]: defaults,
        [ImmichCookie.AccessToken]: defaults,
        [ImmichCookie.MaintenanceToken]: { ...defaults, maxAge: Duration.fromObject({ days: 1 }).toMillis() },
        [ImmichCookie.OAuthState]: defaults,
        [ImmichCookie.OAuthCodeVerifier]: defaults,
        [ImmichCookie.IsAuthenticated]: { ...defaults, httpOnly: false },
        [ImmichCookie.SharedLinkToken]: { ...defaults, maxAge: Duration.fromObject({ days: 1 }).toMillis() },
    };
    for (const { key, value } of values) {
        if (value === null) {
            continue;
        }
        const options = cookieOptions[key];
        res.cookie(key, value, options);
    }
    return body;
};
export const respondWithoutCookie = (res, body, cookies) => {
    for (const cookie of cookies) {
        res.clearCookie(cookie);
    }
    return body;
};
//# sourceMappingURL=response.js.map
import { Response } from 'express';
import { Writable } from 'node:stream';
import { CookieResponse } from "../dtos/auth.dto.js";
import { ImmichCookie } from "../enum.js";
export declare class ClientDisconnectedError extends Error {
}
export declare const waitForDrain: (response: Writable) => Promise<void>;
export declare const respondWithCookie: <T>(res: Response, body: T, { isSecure, values }: CookieResponse) => T;
export declare const respondWithoutCookie: <T>(res: Response, body: T, cookies: ImmichCookie[]) => T;

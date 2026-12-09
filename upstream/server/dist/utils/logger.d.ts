import { HttpException } from '@nestjs/common';
import { Request, Response } from 'express';
import { LoggingRepository } from "../repositories/logging.repository.js";
export declare const isHttpException: (error: Error) => error is HttpException;
export declare const isConnectionAbortedError: (error: Error | any) => boolean;
export declare const onRouteError: (req: Request | undefined, res: Response, error: Error, logger: LoggingRepository) => {
    canWrite: boolean;
};

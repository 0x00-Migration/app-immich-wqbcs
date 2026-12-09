import { NextFunction, Request, Response } from 'express';
import { ConfigRepository } from "../repositories/config.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { AuthService } from "./auth.service.js";
import { SharedLinkService } from "./shared-link.service.js";
import { OpenGraphTags } from "../utils/misc.js";
export declare const render: (index: string, meta: OpenGraphTags) => string;
export declare class ApiService {
    private authService;
    private sharedLinkService;
    private configRepository;
    private logger;
    constructor(authService: AuthService, sharedLinkService: SharedLinkService, configRepository: ConfigRepository, logger: LoggingRepository);
    ssr(excludePaths: string[]): (request: Request, res: Response, next: NextFunction) => Promise<void>;
}

import type { Request, Response } from 'express';
import type { AuthDto } from "../dtos/auth.dto.js";
import { SyncAckDeleteDto, SyncAckDto, SyncAckSetDto, SyncStreamDto } from "../dtos/sync.dto.js";
import { GlobalExceptionFilter } from "../middleware/global-exception.filter.js";
import { SyncService } from "../services/sync.service.js";
export declare class SyncController {
    private service;
    private errorService;
    constructor(service: SyncService, errorService: GlobalExceptionFilter);
    getSyncStream(auth: AuthDto, req: Request, res: Response, dto: SyncStreamDto): Promise<void>;
    getSyncAck(auth: AuthDto): Promise<SyncAckDto[]>;
    sendSyncAck(auth: AuthDto, dto: SyncAckSetDto): Promise<undefined>;
    deleteSyncAck(auth: AuthDto, dto: SyncAckDeleteDto): Promise<void>;
}

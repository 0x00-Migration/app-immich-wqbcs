import type { AuthDto } from "../dtos/auth.dto.js";
import { SessionCreateDto, SessionCreateResponseDto, SessionResponseDto, SessionUpdateDto } from "../dtos/session.dto.js";
import { SessionService } from "../services/session.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class SessionController {
    private service;
    constructor(service: SessionService);
    createSession(auth: AuthDto, dto: SessionCreateDto): Promise<SessionCreateResponseDto>;
    getSessions(auth: AuthDto): Promise<SessionResponseDto[]>;
    deleteAllSessions(auth: AuthDto): Promise<void>;
    updateSession(auth: AuthDto, { id }: UUIDParamDto, dto: SessionUpdateDto): Promise<SessionResponseDto>;
    updateSessionV3(auth: AuthDto, { id }: UUIDParamDto, dto: SessionUpdateDto): Promise<SessionResponseDto>;
    deleteSession(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    lockSession(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
}

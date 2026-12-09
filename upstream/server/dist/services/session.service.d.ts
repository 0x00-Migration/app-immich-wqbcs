import { AuthDto } from "../dtos/auth.dto.js";
import { SessionCreateDto, SessionCreateResponseDto, SessionResponseDto, SessionUpdateDto } from "../dtos/session.dto.js";
import { JobStatus } from "../enum.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
export declare class SessionService extends BaseService {
    handleCleanup(): Promise<JobStatus>;
    create(auth: AuthDto, dto: SessionCreateDto): Promise<SessionCreateResponseDto>;
    getAll(auth: AuthDto): Promise<SessionResponseDto[]>;
    update(auth: AuthDto, id: string, dto: SessionUpdateDto): Promise<SessionResponseDto>;
    delete(auth: AuthDto, id: string): Promise<void>;
    deleteAll(auth: AuthDto): Promise<void>;
    lock(auth: AuthDto, id: string): Promise<void>;
    onAuthChangePassword({ userId, currentSessionId }: ArgOf<'AuthChangePassword'>): Promise<void>;
}

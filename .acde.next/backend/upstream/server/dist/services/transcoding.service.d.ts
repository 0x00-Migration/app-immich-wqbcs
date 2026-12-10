import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
export declare class TranscodingService extends BaseService {
    private sessions;
    private videoInterfaces;
    private cleanupInterval;
    onBootstrap(): Promise<void>;
    onShutdown(): Promise<void[]>;
    onHlsSessionCleanup(): Promise<void>;
    onSessionRequest({ assetId, sessionId, ownerId }: ArgOf<'HlsSessionRequest'>): Promise<void>;
    onSessionEnd({ sessionId }: ArgOf<'HlsSessionEnd'>): Promise<void>;
    onHeartbeat({ sessionId, segmentIndex }: ArgOf<'HlsHeartbeat'>): Promise<void>;
    onSegmentRequest({ sessionId, variantIndex, segmentIndex }: ArgOf<'HlsSegmentRequest'>): Promise<void>;
    private applyBackpressure;
    private startTranscode;
    private failSession;
    private attachProcessHandlers;
    private stopTranscode;
    private pauseTranscode;
    private resumeTranscode;
    private removeSessionDir;
    private removeInactiveSessions;
    private removeExpiredSessions;
}

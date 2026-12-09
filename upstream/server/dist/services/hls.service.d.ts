import { AuthDto } from "../dtos/auth.dto.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
import { ImmichFileResponse } from "../utils/file.js";
export declare class HlsService extends BaseService {
    private pendingSegments;
    private pendingSessions;
    private sessions;
    onSessionResult(event: ArgOf<'HlsSessionResult'>): void;
    onSessionEnd({ sessionId }: ArgOf<'HlsSessionEnd'>): void;
    onSegmentResult(event: ArgOf<'HlsSegmentResult'>): void;
    getMainPlaylist(auth: AuthDto, assetId: string): Promise<string>;
    getMediaPlaylist(auth: AuthDto, assetId: string, sessionId: string, variantIndex: number, position?: number): Promise<string>;
    getSegment(auth: AuthDto, assetId: string, sessionId: string, variantIndex: number, filename: string, initSegment?: number): Promise<ImmichFileResponse>;
    endSession(auth: AuthDto, assetId: string, sessionId: string): Promise<void>;
    private generateMainPlaylist;
    private getSegmentation;
    private positionToSegmentIndex;
    private generateMediaPlaylist;
    private prewarmVariant;
    private getSegmentKey;
    private getSegmentIndex;
    private trackSession;
}

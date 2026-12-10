import type { Insertable, Kysely } from 'kysely';
import { DB } from "../schema/index.js";
import { VideoStreamSegmentTable, VideoStreamSessionTable, VideoStreamVariantTable } from "../schema/tables/video-stream.table.js";
export declare class VideoStreamRepository {
    private db;
    constructor(db: Kysely<DB>);
    createSession(session: Insertable<VideoStreamSessionTable>): Promise<{
        id: string;
    }>;
    createVariant(variant: Insertable<VideoStreamVariantTable>): Promise<{
        id: string;
    }>;
    createSegment(segment: Insertable<VideoStreamSegmentTable>): Promise<void>;
    getSession(id: string): Promise<{
        id: string;
        createdAt: Date;
        assetId: string;
        expiresAt: Date;
    } | undefined>;
    getVariant(id: string): Promise<{
        id: string;
        createdAt: Date;
        bitrate: number;
        sessionId: string;
        codec: import("../enum.js").VideoSegmentCodec;
        resolution: number;
    } | undefined>;
    getSegment(variantId: string, index: number): Promise<{
        index: number;
        variantId: string;
        durationUs: number;
    } | undefined>;
    getExpiredSessions(): Promise<{
        ownerId: string;
        id: string;
    }[]>;
    extendSession(id: string, expiresAt: Date): Promise<void>;
    deleteSession(id: string): Promise<void>;
    getForMainPlaylist(id: string): Promise<{
        videoStream: import("../types.js").VideoStreamInfo & {
            timeBase: number;
        };
        packets: import("../types.js").VideoPacketInfo;
    } | undefined>;
    getForMediaPlaylist(id: string, sessionId: string): Promise<{
        videoStream: import("../types.js").VideoStreamInfo & {
            timeBase: number;
        };
        packets: import("../types.js").VideoPacketInfo;
    } | undefined>;
    getForTranscoding(id: string): Promise<{
        originalPath: string;
        audioStream: {
            index: number;
            codecName: string | null;
            profile: import("../enum.js").AacProfile | null;
            bitrate: number;
        } | null;
        videoStream: import("../types.js").VideoStreamInfo & {
            timeBase: number;
        };
        format: import("../types.js").VideoFormat;
        packets: import("../types.js").VideoPacketInfo;
    } | undefined>;
}

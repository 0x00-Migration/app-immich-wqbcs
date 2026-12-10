import { type Generated, type Timestamp } from '@immich/sql-tools';
import type { VideoSegmentCodec } from "../../enum.js";
export declare class VideoStreamSessionTable {
    id: Generated<string>;
    assetId: string;
    expiresAt: Timestamp;
    createdAt: Generated<Timestamp>;
}
export declare class VideoStreamVariantTable {
    id: Generated<string>;
    sessionId: string;
    createdAt: Generated<Timestamp>;
    bitrate: number;
    codec: VideoSegmentCodec;
    resolution: number;
}
export declare class VideoStreamSegmentTable {
    variantId: string;
    index: number;
    durationUs: number;
}

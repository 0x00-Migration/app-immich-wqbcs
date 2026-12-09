import { Timestamp } from '@immich/sql-tools';
export declare class AssetJobStatusTable {
    assetId: string;
    facesRecognizedAt: Timestamp | null;
    metadataExtractedAt: Timestamp | null;
    duplicatesDetectedAt: Timestamp | null;
    ocrAt: Timestamp | null;
}

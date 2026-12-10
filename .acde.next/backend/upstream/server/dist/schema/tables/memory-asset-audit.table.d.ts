import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class MemoryAssetAuditTable {
    id: Generated<string>;
    memoryId: string;
    assetId: string;
    deletedAt: Generated<Timestamp>;
}

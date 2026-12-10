import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AssetMetadataAuditTable {
    id: Generated<string>;
    assetId: string;
    key: string;
    deletedAt: Generated<Timestamp>;
}

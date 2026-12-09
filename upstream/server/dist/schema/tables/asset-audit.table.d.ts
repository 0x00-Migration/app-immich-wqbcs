import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AssetAuditTable {
    id: Generated<string>;
    assetId: string;
    ownerId: string;
    deletedAt: Generated<Timestamp>;
}

import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AssetFaceAuditTable {
    id: Generated<string>;
    assetFaceId: string;
    assetId: string;
    deletedAt: Generated<Timestamp>;
}

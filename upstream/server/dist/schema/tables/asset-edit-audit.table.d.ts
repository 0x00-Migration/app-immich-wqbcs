import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AssetEditAuditTable {
    id: Generated<string>;
    editId: string;
    assetId: string;
    deletedAt: Generated<Timestamp>;
}

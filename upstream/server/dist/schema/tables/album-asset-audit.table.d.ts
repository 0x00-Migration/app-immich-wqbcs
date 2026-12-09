import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AlbumAssetAuditTable {
    id: Generated<string>;
    albumId: string;
    assetId: string;
    deletedAt: Generated<Timestamp>;
}

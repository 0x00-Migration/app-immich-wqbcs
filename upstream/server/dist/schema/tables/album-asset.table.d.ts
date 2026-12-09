import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AlbumAssetTable {
    albumId: string;
    assetId: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
}

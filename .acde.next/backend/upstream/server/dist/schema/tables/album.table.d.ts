import { Timestamp, type Generated } from '@immich/sql-tools';
import { AssetOrder } from "../../enum.js";
export declare class AlbumTable {
    id: Generated<string>;
    albumName: Generated<string>;
    createdAt: Generated<Timestamp>;
    albumThumbnailAssetId: string | null;
    updatedAt: Generated<Timestamp>;
    description: string | null;
    deletedAt: Timestamp | null;
    isActivityEnabled: Generated<boolean>;
    order: Generated<AssetOrder>;
    updateId: Generated<string>;
}

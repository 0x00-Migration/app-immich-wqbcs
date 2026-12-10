import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class ActivityTable {
    id: Generated<string>;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    albumId: string;
    userId: string;
    assetId: string | null;
    comment: string | null;
    isLiked: Generated<boolean>;
    updateId: Generated<string>;
}

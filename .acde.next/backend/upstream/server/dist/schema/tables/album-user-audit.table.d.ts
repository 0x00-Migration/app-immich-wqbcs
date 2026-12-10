import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AlbumUserAuditTable {
    id: Generated<string>;
    albumId: string;
    userId: string;
    deletedAt: Generated<Timestamp>;
}

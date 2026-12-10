import { Timestamp, type Generated } from '@immich/sql-tools';
import { AlbumUserRole } from "../../enum.js";
export declare class AlbumUserTable {
    albumId: string;
    userId: string;
    role: Generated<AlbumUserRole>;
    createId: Generated<string>;
    createdAt: Generated<Timestamp>;
    updateId: Generated<string>;
    updatedAt: Generated<Timestamp>;
}

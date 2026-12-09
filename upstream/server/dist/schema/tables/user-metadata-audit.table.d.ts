import { Timestamp, type Generated } from '@immich/sql-tools';
import { UserMetadataKey } from "../../enum.js";
export declare class UserMetadataAuditTable {
    id: Generated<string>;
    userId: string;
    key: UserMetadataKey;
    deletedAt: Generated<Timestamp>;
}

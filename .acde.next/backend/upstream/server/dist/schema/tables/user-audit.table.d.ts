import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class UserAuditTable {
    id: Generated<string>;
    userId: string;
    deletedAt: Generated<Timestamp>;
}

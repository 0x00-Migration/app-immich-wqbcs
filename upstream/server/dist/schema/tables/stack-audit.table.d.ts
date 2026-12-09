import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class StackAuditTable {
    id: Generated<string>;
    stackId: string;
    userId: string;
    deletedAt: Generated<Timestamp>;
}

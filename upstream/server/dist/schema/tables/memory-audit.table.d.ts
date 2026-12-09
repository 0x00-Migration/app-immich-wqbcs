import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class MemoryAuditTable {
    id: Generated<string>;
    memoryId: string;
    userId: string;
    deletedAt: Generated<Timestamp>;
}

import { type Generated, type Timestamp } from '@immich/sql-tools';
import { MemoryType } from "../../enum.js";
export declare class MemoryTable {
    id: Generated<string>;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    deletedAt: Timestamp | null;
    ownerId: string;
    type: MemoryType;
    data: Record<string, unknown>;
    isSaved: Generated<boolean>;
    memoryAt: Timestamp;
    seenAt: Timestamp | null;
    showAt: Timestamp | null;
    hideAt: Timestamp | null;
    updateId: Generated<string>;
}

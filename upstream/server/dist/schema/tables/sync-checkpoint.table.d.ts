import { Timestamp, type Generated } from '@immich/sql-tools';
import { SyncEntityType } from "../../enum.js";
export declare class SessionSyncCheckpointTable {
    sessionId: string;
    type: SyncEntityType;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    ack: string;
    updateId: Generated<string>;
}

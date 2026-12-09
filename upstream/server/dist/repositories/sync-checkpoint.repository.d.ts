import { type Insertable, type Kysely } from 'kysely';
import { SyncEntityType } from "../enum.js";
import { DB } from "../schema/index.js";
import { SessionSyncCheckpointTable } from "../schema/tables/sync-checkpoint.table.js";
export declare class SyncCheckpointRepository {
    private db;
    constructor(db: Kysely<DB>);
    getAll(sessionId: string): Promise<{
        type: SyncEntityType;
        ack: string;
    }[]>;
    upsertAll(items: Insertable<SessionSyncCheckpointTable>[]): Promise<import("kysely").InsertResult[]>;
    deleteAll(sessionId: string, types?: SyncEntityType[]): Promise<import("kysely").DeleteResult[]>;
    getNow(): Promise<{
        nowId: string;
    }>;
}

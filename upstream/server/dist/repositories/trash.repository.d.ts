import type { Kysely } from 'kysely';
import { DB } from "../schema/index.js";
export declare class TrashRepository {
    private db;
    constructor(db: Kysely<DB>);
    getDeletedIds(): AsyncIterableIterator<{
        id: string;
    }>;
    restore(userId: string): Promise<number>;
    empty(userId: string): Promise<number>;
    restoreAll(ids: string[]): Promise<number>;
}

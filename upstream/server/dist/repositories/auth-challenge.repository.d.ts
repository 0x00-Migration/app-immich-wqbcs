import type { Insertable, Kysely } from 'kysely';
import { AuthChallengeType } from "../enum.js";
import { DB } from "../schema/index.js";
import { AuthChallengeTable } from "../schema/tables/auth-challenge.table.js";
export declare class AuthChallengeRepository {
    private db;
    constructor(db: Kysely<DB>);
    create(dto: Insertable<AuthChallengeTable>): Promise<import("kysely").InsertResult>;
    consume({ type, challenge }: {
        type: AuthChallengeType;
        challenge: string;
    }): Promise<{
        id: string;
        userId: string | null;
    } | undefined>;
    deleteExpired(): Promise<number>;
}

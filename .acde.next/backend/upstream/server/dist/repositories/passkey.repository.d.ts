import type { Insertable, Kysely, Updateable } from 'kysely';
import { DB } from "../schema/index.js";
import { PasskeyTable } from "../schema/tables/passkey.table.js";
export type PasskeySearchOptions = {
    id?: string;
    userId?: string;
};
export declare class PasskeyRepository {
    private db;
    constructor(db: Kysely<DB>);
    create(dto: Insertable<PasskeyTable>): Promise<{
        id: string;
        createdAt: Date;
        name: string | null;
        updatedAt: Date;
        userId: string;
        credentialId: string;
        transports: string[];
        usedAt: Date | null;
    }>;
    update(id: string, dto: Updateable<PasskeyTable>): Promise<{
        id: string;
        createdAt: Date;
        name: string | null;
        updatedAt: Date;
        userId: string;
        credentialId: string;
        transports: string[];
        usedAt: Date | null;
    }>;
    delete(id: string): Promise<void>;
    getByCredentialId(credentialId: string): Promise<{
        id: string;
        createdAt: Date;
        name: string | null;
        updatedAt: Date;
        updateId: string;
        userId: string;
        credentialId: string;
        transports: string[];
        usedAt: Date | null;
        publicKey: Buffer<ArrayBufferLike>;
        counter: number;
        backedUp: boolean;
        deviceType: string;
    } | undefined>;
    get(id: string): Promise<{
        id: string;
        createdAt: Date;
        name: string | null;
        updatedAt: Date;
        userId: string;
        credentialId: string;
        transports: string[];
        usedAt: Date | null;
    } | undefined>;
    search(options: PasskeySearchOptions): Promise<{
        id: string;
        createdAt: Date;
        name: string | null;
        updatedAt: Date;
        userId: string;
        credentialId: string;
        transports: string[];
        usedAt: Date | null;
    }[]>;
}

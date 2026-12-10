import type { Insertable, Kysely, Updateable } from 'kysely';
import { DB } from "../schema/index.js";
import { ApiKeyTable } from "../schema/tables/api-key.table.js";
export declare class ApiKeyRepository {
    private db;
    constructor(db: Kysely<DB>);
    create(dto: Insertable<ApiKeyTable>): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        userId: string;
        permissions: import("../enum.js").Permission[];
    }>;
    update(userId: string, id: string, dto: Updateable<ApiKeyTable>): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        userId: string;
        permissions: import("../enum.js").Permission[];
    }>;
    delete(userId: string, id: string): Promise<void>;
    getKey(hashedToken: Buffer): Promise<{
        id: string;
        permissions: import("../enum.js").Permission[];
        user: {
            id: string;
            name: string;
            email: string;
            isAdmin: boolean;
            quotaUsageInBytes: number;
            quotaSizeInBytes: number | null;
        } | null;
    } | undefined>;
    getById(userId: string, id: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        userId: string;
        permissions: import("../enum.js").Permission[];
    } | undefined>;
    getByUserId(userId: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        updatedAt: Date;
        userId: string;
        permissions: import("../enum.js").Permission[];
    }[]>;
}

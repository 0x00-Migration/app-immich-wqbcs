import type { Insertable, Kysely, Updateable } from 'kysely';
import { DB } from "../schema/index.js";
import { SessionTable } from "../schema/tables/session.table.js";
export declare class SessionRepository {
    private db;
    constructor(db: Kysely<DB>);
    cleanup(): Promise<{
        id: string;
        deviceType: string;
        deviceOS: string;
    }[]>;
    get(id: string): Promise<{
        id: string;
        expiresAt: Date | null;
        pinExpiresAt: Date | null;
        oauthBearerToken: string | null;
    } | undefined>;
    isPendingSyncReset(id: string): Promise<boolean>;
    getByToken(token: Buffer): Promise<{
        id: string;
        updatedAt: Date;
        pinExpiresAt: Date | null;
        appVersion: string | null;
        user: {
            id: string;
            name: string;
            email: string;
            isAdmin: boolean;
            quotaUsageInBytes: number;
            quotaSizeInBytes: number | null;
        } | null;
    } | undefined>;
    getByUserId(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        userId: string;
        parentId: string | null;
        expiresAt: Date | null;
        deviceType: string;
        token: Buffer<ArrayBufferLike>;
        deviceOS: string;
        appVersion: string | null;
        isPendingSyncReset: boolean;
        pinExpiresAt: Date | null;
        oauthSid: string | null;
        oauthBearerToken: string | null;
    }[]>;
    create(dto: Insertable<SessionTable>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        userId: string;
        parentId: string | null;
        expiresAt: Date | null;
        deviceType: string;
        token: Buffer<ArrayBufferLike>;
        deviceOS: string;
        appVersion: string | null;
        isPendingSyncReset: boolean;
        pinExpiresAt: Date | null;
        oauthSid: string | null;
        oauthBearerToken: string | null;
    }>;
    update(id: string, dto: Updateable<SessionTable>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        userId: string;
        parentId: string | null;
        expiresAt: Date | null;
        deviceType: string;
        token: Buffer<ArrayBufferLike>;
        deviceOS: string;
        appVersion: string | null;
        isPendingSyncReset: boolean;
        pinExpiresAt: Date | null;
        oauthSid: string | null;
        oauthBearerToken: string | null;
    }>;
    delete(id: string): Promise<void>;
    invalidateAll({ userId, excludeId }: {
        userId: string;
        excludeId?: string;
    }): Promise<void>;
    invalidateOAuth({ oauthSid, oauthId }: {
        oauthSid?: string;
        oauthId?: string;
    }): Promise<string[]>;
    lockAll(userId: string): Promise<void>;
    resetSyncProgress(sessionId: string): Promise<void>;
}

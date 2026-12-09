import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class SessionTable {
    id: Generated<string>;
    token: Buffer;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    expiresAt: Timestamp | null;
    userId: string;
    parentId: string | null;
    deviceType: Generated<string>;
    deviceOS: Generated<string>;
    appVersion: string | null;
    updateId: Generated<string>;
    isPendingSyncReset: Generated<boolean>;
    pinExpiresAt: Timestamp | null;
    oauthSid: string | null;
    oauthBearerToken: string | null;
}

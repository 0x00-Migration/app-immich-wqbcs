import { Timestamp, type Generated } from '@immich/sql-tools';
import { ColumnType } from 'kysely';
export declare class PasskeyTable {
    id: Generated<string>;
    name: string | null;
    credentialId: string;
    publicKey: Buffer;
    counter: Generated<ColumnType<number>>;
    transports: string[];
    backedUp: Generated<boolean>;
    deviceType: string;
    userId: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    usedAt: Timestamp | null;
    updateId: Generated<string>;
}

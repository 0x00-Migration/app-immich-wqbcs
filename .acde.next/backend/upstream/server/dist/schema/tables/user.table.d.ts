import { Timestamp, type Generated } from '@immich/sql-tools';
import { ColumnType } from 'kysely';
import { UserAvatarColor, UserStatus } from "../../enum.js";
export declare class UserTable {
    id: Generated<string>;
    email: string;
    password: string | null;
    pinCode: string | null;
    createdAt: Generated<Timestamp>;
    profileImagePath: Generated<string>;
    isAdmin: Generated<boolean>;
    shouldChangePassword: Generated<boolean>;
    avatarColor: UserAvatarColor | null;
    deletedAt: Timestamp | null;
    oauthId: string | null;
    updatedAt: Generated<Timestamp>;
    storageLabel: string | null;
    name: string;
    quotaSizeInBytes: ColumnType<number> | null;
    quotaUsageInBytes: Generated<ColumnType<number>>;
    status: Generated<UserStatus>;
    profileChangedAt: Generated<Timestamp>;
    updateId: Generated<string>;
    clusterGroupId: string;
}

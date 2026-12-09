import { Timestamp, type Generated } from '@immich/sql-tools';
import { UserMetadataKey } from "../../enum.js";
import type { UserMetadata, UserMetadataItem } from "../../types.js";
export declare class UserMetadataTable<T extends keyof UserMetadata = UserMetadataKey> implements UserMetadataItem<T> {
    userId: string;
    key: T;
    value: UserMetadata[T];
    updateId: Generated<string>;
    updatedAt: Generated<Timestamp>;
}

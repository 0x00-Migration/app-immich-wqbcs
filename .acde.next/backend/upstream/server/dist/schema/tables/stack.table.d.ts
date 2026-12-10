import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class StackTable {
    id: Generated<string>;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
    primaryAssetId: string;
    ownerId: string;
}

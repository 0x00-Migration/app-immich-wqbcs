import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class TagTable {
    id: Generated<string>;
    userId: string;
    value: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    color: string | null;
    parentId: string | null;
    updateId: Generated<string>;
}

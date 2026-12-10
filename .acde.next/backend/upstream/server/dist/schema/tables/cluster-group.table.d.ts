import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class ClusterGroupTable {
    id: Generated<string>;
    name: string | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
}

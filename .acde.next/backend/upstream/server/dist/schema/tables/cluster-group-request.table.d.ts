import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class ClusterGroupRequestTable {
    id: Generated<string>;
    clusterGroupId: string;
    userId: string;
    createdAt: Generated<Timestamp>;
}

import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class PersonGroupAuditTable {
    id: Generated<string>;
    personGroupId: string;
    clusterGroupId: string;
    deletedAt: Generated<Timestamp>;
}

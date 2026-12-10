import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class PersonAuditTable {
    id: Generated<string>;
    personGroupId: string;
    ownerId: string;
    deletedAt: Generated<Timestamp>;
}

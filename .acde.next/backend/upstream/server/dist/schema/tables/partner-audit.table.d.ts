import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class PartnerAuditTable {
    id: Generated<string>;
    sharedById: string;
    sharedWithId: string;
    deletedAt: Generated<Timestamp>;
}

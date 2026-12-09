import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class PartnerTable {
    sharedById: string;
    sharedWithId: string;
    createdAt: Generated<Timestamp>;
    createId: Generated<string>;
    updatedAt: Generated<Timestamp>;
    inTimeline: Generated<boolean>;
    updateId: Generated<string>;
}

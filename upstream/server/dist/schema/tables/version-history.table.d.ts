import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class VersionHistoryTable {
    id: Generated<string>;
    createdAt: Generated<Timestamp>;
    version: string;
}

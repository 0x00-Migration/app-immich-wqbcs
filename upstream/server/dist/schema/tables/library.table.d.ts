import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class LibraryTable {
    id: Generated<string>;
    name: string;
    ownerId: string;
    importPaths: string[];
    exclusionPatterns: string[];
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Date>;
    deletedAt: Timestamp | null;
    refreshedAt: Timestamp | null;
    updateId: Generated<string>;
}

import { Timestamp, type Generated } from '@immich/sql-tools';
import { Permission } from "../../enum.js";
export declare class ApiKeyTable {
    id: Generated<string>;
    name: string;
    key: Buffer;
    userId: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    permissions: Permission[];
    updateId: Generated<string>;
}

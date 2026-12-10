import { Timestamp, type Generated } from '@immich/sql-tools';
import { PersonUserRole } from "../../dtos/person.dto.js";
export declare class PersonUserTable {
    personGroupId: string;
    sharedById: string;
    sharedWithId: string;
    role: PersonUserRole;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
}

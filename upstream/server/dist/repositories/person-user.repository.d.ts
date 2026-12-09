import { Insertable, Kysely } from 'kysely';
import { PersonUserRole, PersonUsersDeleteDto, PersonUsersSearchDto } from "../dtos/person.dto.js";
import { DB } from "../schema/index.js";
import { PersonUserTable } from "../schema/tables/person-user.table.js";
type CreateAllForOwnerOptions = {
    ownerId: string;
    sharedWithIds: string[];
    role: PersonUserRole;
};
export declare class PersonUserRepository {
    private db;
    constructor(db: Kysely<DB>);
    searchPeopleUsers(ownerId: string, dto: PersonUsersSearchDto): Promise<{
        role: PersonUserRole;
        sharedById: string;
        sharedWithId: string;
        personId: string;
        sharedBy: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("../enum.js").UserAvatarColor | null;
            profileImagePath: string;
            profileChangedAt: string;
        };
        sharedWith: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("../enum.js").UserAvatarColor | null;
            profileImagePath: string;
            profileChangedAt: string;
        };
    }[]>;
    createAll(dto: Insertable<PersonUserTable>[]): never[] | Promise<{
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        role: PersonUserRole;
        sharedById: string;
        personGroupId: string;
        sharedWithId: string;
    }[]>;
    createAllForOwner({ ownerId, sharedWithIds, role }: CreateAllForOwnerOptions): never[] | Promise<{
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        role: PersonUserRole;
        sharedById: string;
        personGroupId: string;
        sharedWithId: string;
    }[]>;
    deleteAll(sharedById: string, dto: PersonUsersDeleteDto): Promise<void>;
}
export {};

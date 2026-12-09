import type { Insertable, Kysely, Updateable } from 'kysely';
import { DB } from "../schema/index.js";
import { PartnerTable } from "../schema/tables/partner.table.js";
export interface PartnerIds {
    sharedById: string;
    sharedWithId: string;
}
export declare class PartnerRepository {
    private db;
    constructor(db: Kysely<DB>);
    getAll(userId: string): Promise<{
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        sharedById: string;
        createId: string;
        sharedWithId: string;
        inTimeline: boolean;
        sharedBy: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedBy: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedBy", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        } | null;
        sharedWith: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedWith: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedWith", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        } | null;
    }[]>;
    get({ sharedWithId, sharedById }: PartnerIds): Promise<{
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        sharedById: string;
        createId: string;
        sharedWithId: string;
        inTimeline: boolean;
        sharedBy: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedBy: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedBy", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        } | null;
        sharedWith: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedWith: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedWith", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        } | null;
    } | undefined>;
    create(values: Insertable<PartnerTable>): Promise<{
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        sharedById: string;
        sharedBy: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedBy: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedBy", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        };
        sharedWith: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedWith: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedWith", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        };
        createId: string;
        sharedWithId: string;
        inTimeline: boolean;
    }>;
    update({ sharedWithId, sharedById }: PartnerIds, values: Updateable<PartnerTable>): Promise<{
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        sharedById: string;
        sharedBy: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedBy: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedBy", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        };
        sharedWith: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB & {
                sharedWith: import("../schema/tables/user.table.js").UserTable;
            }, "partner" | "sharedWith", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        };
        createId: string;
        sharedWithId: string;
        inTimeline: boolean;
    }>;
    remove({ sharedWithId, sharedById }: PartnerIds): Promise<void>;
    private builder;
}

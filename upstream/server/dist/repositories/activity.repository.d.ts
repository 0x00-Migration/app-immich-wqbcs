import { type Insertable, type Kysely } from 'kysely';
import { DB } from "../schema/index.js";
import { ActivityTable } from "../schema/tables/activity.table.js";
export interface ActivitySearch {
    albumId?: string;
    assetId?: string | null;
    userId?: string;
    isLiked?: boolean;
}
export declare class ActivityRepository {
    private db;
    constructor(db: Kysely<DB>);
    search(options: ActivitySearch): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        comment: string | null;
        updateId: string;
        assetId: string | null;
        userId: string;
        albumId: string;
        isLiked: boolean;
        user: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("../enum.js").UserAvatarColor | null;
            profileImagePath: string;
            profileChangedAt: string;
        };
    }[]>;
    create(activity: Insertable<ActivityTable>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        comment: string | null;
        updateId: string;
        user: {
            id: string;
            name: string;
            email: string;
            avatarColor: import("kysely").ExtractColumnType<DB, "user" | "activity", "avatarColor">;
            profileImagePath: string;
            profileChangedAt: string;
        };
        assetId: string | null;
        userId: string;
        albumId: string;
        isLiked: boolean;
    }>;
    delete(id: string): Promise<void>;
    getStatistics({ albumId, assetId, }: {
        albumId: string;
        assetId?: string;
    }): Promise<{
        comments: number;
        likes: number;
    }>;
}

import { type Insertable, type Kysely } from 'kysely';
import { DB } from "../schema/index.js";
import { ClusterGroupRequestTable } from "../schema/tables/cluster-group-request.table.js";
export declare class ClusterGroupRepository {
    private db;
    constructor(db: Kysely<DB>);
    create(): Promise<{
        id: string;
        createdAt: Date;
        name: string | null;
        updatedAt: Date;
        updateId: string;
    }>;
    hasOtherMembers({ clusterGroupId, userId }: {
        clusterGroupId: string;
        userId: string;
    }): Promise<boolean>;
    createRequest(request: Insertable<ClusterGroupRequestTable>): Promise<{
        id: string;
        createdAt: Date;
        clusterGroupId: string;
        userId: string;
        isInserted: boolean;
    } | undefined>;
    getRequest(id: string): Promise<{
        id: string;
        createdAt: Date;
        clusterGroupId: string;
        userId: string;
    } | undefined>;
    searchRequests({ userId, clusterGroupId }?: {
        userId?: string;
        clusterGroupId?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        clusterGroupId: string;
        userId: string;
    }[]>;
    getUsers({ clusterGroupId, userId }: {
        clusterGroupId: string;
        userId: string;
    }): Promise<{
        id: string;
        name: string;
        email: string;
        avatarColor: import("../enum.js").UserAvatarColor | null;
        profileImagePath: string;
        profileChangedAt: Date;
    }[]>;
    deleteRequest(id: string): Promise<void>;
}

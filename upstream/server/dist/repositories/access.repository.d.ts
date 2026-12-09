import { type Kysely } from 'kysely';
import { PersonUserRole } from "../dtos/person.dto.js";
import { AlbumUserRole } from "../enum.js";
import { PersonId } from "./person.repository.js";
import { DB } from "../schema/index.js";
declare class ActivityAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, activityIds: Set<string>): Promise<Set<string>>;
    checkAlbumOwnerAccess(userId: string, activityIds: Set<string>): Promise<Set<string>>;
    checkCreateAccess(userId: string, albumIds: Set<string>): Promise<Set<string>>;
}
declare class AlbumAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, albumIds: Set<string>): Promise<Set<string>>;
    checkSharedAlbumAccess(userId: string, albumIds: Set<string>, access: AlbumUserRole): Promise<Set<string>>;
    checkSharedLinkAccess(sharedLinkId: string, albumIds: Set<string>): Promise<Set<string>>;
}
declare class AssetAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkAlbumAccess(userId: string, assetIds: Set<string>): Promise<Set<string>>;
    checkOwnerAccess(userId: string, assetIds: Set<string>, hasElevatedPermission: boolean | undefined): Promise<Set<string>>;
    checkPartnerAccess(userId: string, assetIds: Set<string>): Promise<Set<string>>;
    checkSharedLinkAccess(sharedLinkId: string, assetIds: Set<string>): Promise<Set<string>>;
}
declare class AssetFileAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, fileIds: Set<string>, hasElevatedPermission: boolean | undefined): Promise<Set<string>>;
}
declare class AuthDeviceAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, deviceIds: Set<string>): Promise<Set<string>>;
}
declare class DuplicateAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, duplicateIds: Set<string>): Promise<Set<string>>;
}
declare class NotificationAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, notificationIds: Set<string>): Promise<Set<string>>;
}
declare class SessionAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, sessionIds: Set<string>): Promise<Set<string>>;
}
declare class StackAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, stackIds: Set<string>): Promise<Set<string>>;
}
declare class TimelineAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkPartnerAccess(userId: string, partnerIds: Set<string>): Promise<Set<string>>;
}
declare class MemoryAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, memoryIds: Set<string>): Promise<Set<string>>;
}
declare class ClusterGroupAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkInviteAccess(userId: string, clusterGroupIds: Set<string>): Set<string> | Promise<Set<string>>;
    checkOwnerAccess(userId: string, clusterGroupIds: Set<string>): Promise<Set<string>>;
}
declare class ClusterGroupRequestAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, clusterGroupRequestIds: Set<string>): Set<string> | Promise<Set<string>>;
    checkGroupAccess(userId: string, clusterGroupRequestIds: Set<string>): Set<string> | Promise<Set<string>>;
}
declare class PasskeyAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, passkeyIds: Set<string>): Promise<Set<string>>;
}
declare class PersonAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkAccess(userId: string, personIds: Set<PersonId>, roles: PersonUserRole[]): Promise<Set<PersonId>>;
    checkFaceOwnerAccess(userId: string, assetFaceIds: Set<string>): Promise<Set<string>>;
}
declare class PartnerAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkUpdateAccess(userId: string, partnerIds: Set<string>): Promise<Set<string>>;
}
declare class TagAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, tagIds: Set<string>): Promise<Set<string>>;
}
declare class WorkflowAccess {
    private db;
    constructor(db: Kysely<DB>);
    checkOwnerAccess(userId: string, workflowIds: Set<string>): Promise<Set<string>>;
}
export declare class AccessRepository {
    activity: ActivityAccess;
    album: AlbumAccess;
    asset: AssetAccess;
    assetFile: AssetFileAccess;
    authDevice: AuthDeviceAccess;
    duplicate: DuplicateAccess;
    memory: MemoryAccess;
    notification: NotificationAccess;
    clusterGroup: ClusterGroupAccess;
    clusterGroupRequest: ClusterGroupRequestAccess;
    person: PersonAccess;
    partner: PartnerAccess;
    passkey: PasskeyAccess;
    session: SessionAccess;
    stack: StackAccess;
    tag: TagAccess;
    timeline: TimelineAccess;
    workflow: WorkflowAccess;
    constructor(db: Kysely<DB>);
}
export {};

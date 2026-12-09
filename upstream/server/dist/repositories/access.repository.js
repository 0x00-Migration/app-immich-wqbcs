var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable } from '@nestjs/common';
import { sql } from 'kysely';
import { InjectKysely } from 'nestjs-kysely';
import { ChunkedSet, DummyValue, GenerateSql } from "../decorators.js";
import { PersonUserRole } from "../dtos/person.dto.js";
import { AlbumUserRole, AssetVisibility } from "../enum.js";
import { asUuid } from "../utils/database.js";
class ActivityAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, activityIds) {
        if (activityIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('activity')
            .select('activity.id')
            .where('activity.id', 'in', [...activityIds])
            .where('activity.userId', '=', userId)
            .execute()
            .then((activities) => new Set(activities.map((activity) => activity.id)));
    }
    async checkAlbumOwnerAccess(userId, activityIds) {
        if (activityIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('activity')
            .select('activity.id')
            .innerJoin('album', (join) => join.onRef('activity.albumId', '=', 'album.id').on('album.deletedAt', 'is', null))
            .innerJoin('album_user', (join) => join
            .onRef('album.id', '=', 'album_user.albumId')
            .on('album_user.role', '=', sql.lit(AlbumUserRole.Owner))
            .on('album_user.userId', '=', asUuid(userId)))
            .where('activity.id', 'in', [...activityIds])
            .execute()
            .then((activities) => new Set(activities.map((activity) => activity.id)));
    }
    async checkCreateAccess(userId, albumIds) {
        if (albumIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('album')
            .select('album.id')
            .innerJoin('album_user as albumUsers', 'albumUsers.albumId', 'album.id')
            .innerJoin('user', (join) => join.onRef('user.id', '=', 'albumUsers.userId').on('user.deletedAt', 'is', null))
            .where('album.id', 'in', [...albumIds])
            .where('album.isActivityEnabled', '=', true)
            .where((eb) => eb('user.id', '=', userId))
            .where('album.deletedAt', 'is', null)
            .execute()
            .then((albums) => new Set(albums.map((album) => album.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], ActivityAccess.prototype, "checkOwnerAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], ActivityAccess.prototype, "checkAlbumOwnerAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], ActivityAccess.prototype, "checkCreateAccess", null);
class AlbumAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, albumIds) {
        if (albumIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('album')
            .select('album.id')
            .where('album.id', 'in', [...albumIds])
            .innerJoin('album_user', (join) => join
            .onRef('album.id', '=', 'album_user.albumId')
            .on('album_user.role', '=', sql.lit(AlbumUserRole.Owner))
            .on('album_user.userId', '=', userId))
            .where('album.deletedAt', 'is', null)
            .execute()
            .then((albums) => new Set(albums.map((album) => album.id)));
    }
    async checkSharedAlbumAccess(userId, albumIds, access) {
        if (albumIds.size === 0) {
            return new Set();
        }
        const accessRole = access === AlbumUserRole.Editor ? [AlbumUserRole.Editor] : [AlbumUserRole.Editor, AlbumUserRole.Viewer];
        return this.db
            .selectFrom('album')
            .select('album.id')
            .innerJoin('album_user', 'album_user.albumId', 'album.id')
            .innerJoin('user', (join) => join.onRef('user.id', '=', 'album_user.userId').on('user.deletedAt', 'is', null))
            .where('album.id', 'in', [...albumIds])
            .where('album.deletedAt', 'is', null)
            .where('user.id', '=', userId)
            .where('album_user.role', 'in', [...accessRole])
            .execute()
            .then((albums) => new Set(albums.map((album) => album.id)));
    }
    async checkSharedLinkAccess(sharedLinkId, albumIds) {
        if (albumIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('shared_link')
            .select('shared_link.albumId')
            .where('shared_link.id', '=', sharedLinkId)
            .where('shared_link.albumId', 'in', [...albumIds])
            .execute()
            .then((sharedLinks) => new Set(sharedLinks.filter((sharedLink) => sharedLink.albumId).map((sharedLink) => sharedLink.albumId)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], AlbumAccess.prototype, "checkOwnerAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set, String]),
    __metadata("design:returntype", Promise)
], AlbumAccess.prototype, "checkSharedAlbumAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], AlbumAccess.prototype, "checkSharedLinkAccess", null);
class AssetAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkAlbumAccess(userId, assetIds) {
        if (assetIds.size === 0) {
            return new Set();
        }
        return this.db
            .with('target', (qb) => qb.selectNoFrom(sql `array[${sql.join([...assetIds])}]::uuid[]`.as('ids')))
            .selectFrom('album')
            .innerJoin('album_asset as albumAssets', 'album.id', 'albumAssets.albumId')
            .innerJoin('asset', (join) => join.onRef('asset.id', '=', 'albumAssets.assetId').on('asset.deletedAt', 'is', null))
            .leftJoin('album_user as albumUsers', 'albumUsers.albumId', 'album.id')
            .leftJoin('user', (join) => join.onRef('user.id', '=', 'albumUsers.userId').on('user.deletedAt', 'is', null))
            .crossJoin('target')
            .select(['asset.id', 'asset.livePhotoVideoId'])
            .where((eb) => eb.or([
            eb('asset.id', '=', sql `any(target.ids)`),
            eb('asset.livePhotoVideoId', '=', sql `any(target.ids)`),
        ]))
            .where('user.id', '=', userId)
            .where('album.deletedAt', 'is', null)
            .execute()
            .then((assets) => {
            const allowedIds = new Set();
            for (const asset of assets) {
                if (asset.id && assetIds.has(asset.id)) {
                    allowedIds.add(asset.id);
                }
                if (asset.livePhotoVideoId && assetIds.has(asset.livePhotoVideoId)) {
                    allowedIds.add(asset.livePhotoVideoId);
                }
            }
            return allowedIds;
        });
    }
    async checkOwnerAccess(userId, assetIds, hasElevatedPermission) {
        if (assetIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('asset')
            .select('asset.id')
            .where('asset.id', 'in', [...assetIds])
            .where('asset.ownerId', '=', userId)
            .$if(!hasElevatedPermission, (eb) => eb.where('asset.visibility', '!=', AssetVisibility.Locked))
            .execute()
            .then((assets) => new Set(assets.map((asset) => asset.id)));
    }
    async checkPartnerAccess(userId, assetIds) {
        if (assetIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('partner')
            .innerJoin('user as sharedBy', (join) => join.onRef('sharedBy.id', '=', 'partner.sharedById').on('sharedBy.deletedAt', 'is', null))
            .innerJoin('asset', (join) => join.onRef('asset.ownerId', '=', 'sharedBy.id').on('asset.deletedAt', 'is', null))
            .select('asset.id')
            .where('partner.sharedWithId', '=', userId)
            .where((eb) => eb.or([
            eb('asset.visibility', '=', sql.lit(AssetVisibility.Timeline)),
            eb('asset.visibility', '=', sql.lit(AssetVisibility.Hidden)),
        ]))
            .where('asset.id', 'in', [...assetIds])
            .execute()
            .then((assets) => new Set(assets.map((asset) => asset.id)));
    }
    async checkSharedLinkAccess(sharedLinkId, assetIds) {
        if (assetIds.size === 0) {
            return new Set();
        }
        return this.db
            .with('target', (qb) => qb.selectNoFrom(sql `array[${sql.join([...assetIds])}]::uuid[]`.as('ids')))
            .with('link', (qb) => qb
            .selectFrom('shared_link')
            .select(['shared_link.id', 'shared_link.albumId'])
            .where('shared_link.id', '=', sharedLinkId))
            .selectFrom('asset')
            .crossJoin('target')
            .innerJoinLateral((eb) => eb
            .selectFrom('link')
            .innerJoin('shared_link_asset', 'shared_link_asset.sharedLinkId', 'link.id')
            .select(sql.lit(1).as('match'))
            .whereRef('shared_link_asset.assetId', '=', 'asset.id')
            .unionAll(eb
            .selectFrom('link')
            .innerJoin('album', (join) => join.onRef('album.id', '=', 'link.albumId').on('album.deletedAt', 'is', null))
            .innerJoin('album_asset', 'album_asset.albumId', 'album.id')
            .select(sql.lit(1).as('match'))
            .whereRef('album_asset.assetId', '=', 'asset.id'))
            .limit(1)
            .as('membership'), (join) => join.onTrue())
            .select(['asset.id', 'asset.livePhotoVideoId'])
            .where('asset.deletedAt', 'is', null)
            .where((eb) => eb.or([
            eb('asset.id', '=', eb.fn.any('target.ids')),
            eb('asset.livePhotoVideoId', '=', eb.fn.any('target.ids')),
        ]))
            .execute()
            .then((rows) => {
            const allowedIds = new Set();
            for (const row of rows) {
                if (assetIds.has(row.id)) {
                    allowedIds.add(row.id);
                }
                if (row.livePhotoVideoId && assetIds.has(row.livePhotoVideoId)) {
                    allowedIds.add(row.livePhotoVideoId);
                }
            }
            return allowedIds;
        });
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], AssetAccess.prototype, "checkAlbumAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set, Object]),
    __metadata("design:returntype", Promise)
], AssetAccess.prototype, "checkOwnerAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], AssetAccess.prototype, "checkPartnerAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], AssetAccess.prototype, "checkSharedLinkAccess", null);
class AssetFileAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, fileIds, hasElevatedPermission) {
        if (fileIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('asset_file')
            .select('asset_file.id')
            .innerJoin('asset', 'asset.id', 'asset_file.assetId')
            .$if(!hasElevatedPermission, (eb) => eb.where('asset.visibility', '!=', AssetVisibility.Locked))
            .where('asset.ownerId', '=', userId)
            .where('asset_file.id', 'in', [...fileIds])
            .execute()
            .then((files) => new Set(files.map(({ id }) => id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set, Object]),
    __metadata("design:returntype", Promise)
], AssetFileAccess.prototype, "checkOwnerAccess", null);
class AuthDeviceAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, deviceIds) {
        if (deviceIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('session')
            .select('session.id')
            .where('session.userId', '=', userId)
            .where('session.id', 'in', [...deviceIds])
            .execute()
            .then((tokens) => new Set(tokens.map((token) => token.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], AuthDeviceAccess.prototype, "checkOwnerAccess", null);
class DuplicateAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, duplicateIds) {
        if (duplicateIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('asset')
            .select('asset.duplicateId')
            .where('asset.duplicateId', 'in', [...duplicateIds])
            .where('asset.ownerId', '=', userId)
            .where('asset.deletedAt', 'is', null)
            .$narrowType()
            .execute()
            .then((assets) => new Set(assets.map((asset) => asset.duplicateId)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], DuplicateAccess.prototype, "checkOwnerAccess", null);
class NotificationAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, notificationIds) {
        if (notificationIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('notification')
            .select('notification.id')
            .where('notification.id', 'in', [...notificationIds])
            .where('notification.userId', '=', userId)
            .execute()
            .then((stacks) => new Set(stacks.map((stack) => stack.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], NotificationAccess.prototype, "checkOwnerAccess", null);
class SessionAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, sessionIds) {
        if (sessionIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('session')
            .select('session.id')
            .where('session.id', 'in', [...sessionIds])
            .where('session.userId', '=', userId)
            .execute()
            .then((sessions) => new Set(sessions.map((session) => session.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], SessionAccess.prototype, "checkOwnerAccess", null);
class StackAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, stackIds) {
        if (stackIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('stack')
            .select('stack.id')
            .where('stack.id', 'in', [...stackIds])
            .where('stack.ownerId', '=', userId)
            .execute()
            .then((stacks) => new Set(stacks.map((stack) => stack.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], StackAccess.prototype, "checkOwnerAccess", null);
class TimelineAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkPartnerAccess(userId, partnerIds) {
        if (partnerIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('partner')
            .select('partner.sharedById')
            .where('partner.sharedById', 'in', [...partnerIds])
            .where('partner.sharedWithId', '=', userId)
            .execute()
            .then((partners) => new Set(partners.map((partner) => partner.sharedById)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], TimelineAccess.prototype, "checkPartnerAccess", null);
class MemoryAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, memoryIds) {
        if (memoryIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('memory')
            .select('memory.id')
            .where('memory.id', 'in', [...memoryIds])
            .where('memory.ownerId', '=', userId)
            .where('memory.deletedAt', 'is', null)
            .execute()
            .then((memories) => new Set(memories.map((memory) => memory.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], MemoryAccess.prototype, "checkOwnerAccess", null);
class ClusterGroupAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    checkInviteAccess(userId, clusterGroupIds) {
        if (clusterGroupIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('cluster_group_request')
            .select('cluster_group_request.clusterGroupId')
            .where('cluster_group_request.clusterGroupId', 'in', [...clusterGroupIds])
            .where('cluster_group_request.userId', '=', userId)
            .execute()
            .then((requests) => new Set(requests.map((request) => request.clusterGroupId)));
    }
    async checkOwnerAccess(userId, clusterGroupIds) {
        if (clusterGroupIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('user')
            .select('user.clusterGroupId')
            .where('user.clusterGroupId', 'in', [...clusterGroupIds])
            .where('user.id', '=', userId)
            .execute()
            .then((users) => new Set(users.map((user) => user.clusterGroupId)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", void 0)
], ClusterGroupAccess.prototype, "checkInviteAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], ClusterGroupAccess.prototype, "checkOwnerAccess", null);
class ClusterGroupRequestAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    checkOwnerAccess(userId, clusterGroupRequestIds) {
        if (clusterGroupRequestIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('cluster_group_request')
            .select('cluster_group_request.id')
            .where('cluster_group_request.id', 'in', [...clusterGroupRequestIds])
            .where('cluster_group_request.userId', '=', userId)
            .execute()
            .then((requests) => new Set(requests.map(({ id }) => id)));
    }
    checkGroupAccess(userId, clusterGroupRequestIds) {
        if (clusterGroupRequestIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('cluster_group_request')
            .select('cluster_group_request.id')
            .where('cluster_group_request.id', 'in', [...clusterGroupRequestIds])
            .where('cluster_group_request.clusterGroupId', '=', (eb) => eb.selectFrom('user').select('user.clusterGroupId').where('user.id', '=', userId))
            .execute()
            .then((requests) => new Set(requests.map(({ id }) => id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", void 0)
], ClusterGroupRequestAccess.prototype, "checkOwnerAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", void 0)
], ClusterGroupRequestAccess.prototype, "checkGroupAccess", null);
class PasskeyAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, passkeyIds) {
        if (passkeyIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('passkey')
            .select('passkey.id')
            .where('passkey.id', 'in', [...passkeyIds])
            .where('passkey.userId', '=', userId)
            .execute()
            .then((passkeys) => new Set(passkeys.map((passkey) => passkey.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], PasskeyAccess.prototype, "checkOwnerAccess", null);
class PersonAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkAccess(userId, personIds, roles) {
        if (personIds.size === 0 || roles.length === 0) {
            return new Set();
        }
        const personGroupIds = personIds
            .values()
            .map(({ personGroupId }) => personGroupId)
            .toArray();
        const ownerIds = personIds
            .values()
            .map(({ ownerId }) => ownerId)
            .toArray();
        return this.db
            .selectFrom(sql `(
      select
        unnest(${personGroupIds}::uuid[]) as "personGroupId",
        unnest(${ownerIds}::uuid[]) as "ownerId"
    )`.as('people'))
            .select(['personGroupId', 'ownerId'])
            .where((eb) => eb.or([
            eb.exists(eb
                .selectFrom('person')
                .whereRef('people.personGroupId', '=', 'person.personGroupId')
                .whereRef('people.ownerId', '=', 'person.ownerId')
                .where('person.ownerId', '=', userId)
                .selectAll()),
            eb.exists(eb
                .selectFrom('person_user')
                .where('person_user.sharedWithId', '=', userId)
                .where('person_user.role', 'in', roles)
                .whereRef('people.personGroupId', '=', 'person_user.personGroupId')
                .whereRef('people.ownerId', '=', 'person_user.sharedById')
                .selectAll()),
        ]))
            .execute()
            .then((items) => new Set(items));
    }
    async checkFaceOwnerAccess(userId, assetFaceIds) {
        if (assetFaceIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('asset_face')
            .select('asset_face.id')
            .leftJoin('asset', (join) => join.onRef('asset.id', '=', 'asset_face.assetId').on('asset.deletedAt', 'is', null))
            .where('asset_face.id', 'in', [...assetFaceIds])
            .where('asset.ownerId', '=', userId)
            .execute()
            .then((faces) => new Set(faces.map((face) => face.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET, [PersonUserRole.Admin]] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set, Array]),
    __metadata("design:returntype", Promise)
], PersonAccess.prototype, "checkAccess", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], PersonAccess.prototype, "checkFaceOwnerAccess", null);
class PartnerAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkUpdateAccess(userId, partnerIds) {
        if (partnerIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('partner')
            .select('partner.sharedById')
            .where('partner.sharedById', 'in', [...partnerIds])
            .where('partner.sharedWithId', '=', userId)
            .execute()
            .then((partners) => new Set(partners.map((partner) => partner.sharedById)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], PartnerAccess.prototype, "checkUpdateAccess", null);
class TagAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, tagIds) {
        if (tagIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('tag')
            .select('tag.id')
            .where('tag.id', 'in', [...tagIds])
            .where('tag.userId', '=', userId)
            .execute()
            .then((tags) => new Set(tags.map((tag) => tag.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], TagAccess.prototype, "checkOwnerAccess", null);
class WorkflowAccess {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkOwnerAccess(userId, workflowIds) {
        if (workflowIds.size === 0) {
            return new Set();
        }
        return this.db
            .selectFrom('workflow')
            .select('workflow.id')
            .where('workflow.id', 'in', [...workflowIds])
            .where('workflow.ownerId', '=', userId)
            .execute()
            .then((workflows) => new Set(workflows.map((workflow) => workflow.id)));
    }
}
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID_SET] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Set]),
    __metadata("design:returntype", Promise)
], WorkflowAccess.prototype, "checkOwnerAccess", null);
let AccessRepository = class AccessRepository {
    activity;
    album;
    asset;
    assetFile;
    authDevice;
    duplicate;
    memory;
    notification;
    clusterGroup;
    clusterGroupRequest;
    person;
    partner;
    passkey;
    session;
    stack;
    tag;
    timeline;
    workflow;
    constructor(db) {
        this.activity = new ActivityAccess(db);
        this.album = new AlbumAccess(db);
        this.asset = new AssetAccess(db);
        this.assetFile = new AssetFileAccess(db);
        this.authDevice = new AuthDeviceAccess(db);
        this.duplicate = new DuplicateAccess(db);
        this.memory = new MemoryAccess(db);
        this.notification = new NotificationAccess(db);
        this.clusterGroup = new ClusterGroupAccess(db);
        this.clusterGroupRequest = new ClusterGroupRequestAccess(db);
        this.person = new PersonAccess(db);
        this.partner = new PartnerAccess(db);
        this.passkey = new PasskeyAccess(db);
        this.session = new SessionAccess(db);
        this.stack = new StackAccess(db);
        this.tag = new TagAccess(db);
        this.timeline = new TimelineAccess(db);
        this.workflow = new WorkflowAccess(db);
    }
};
AccessRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], AccessRepository);
export { AccessRepository };
//# sourceMappingURL=access.repository.js.map
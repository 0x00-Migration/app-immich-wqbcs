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
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { MemoryType } from "../enum.js";
const dummyBackfillOptions = {
    nowId: DummyValue.UUID,
    beforeUpdateId: DummyValue.UUID,
    afterUpdateId: DummyValue.UUID,
};
const dummyCreateAfterOptions = {
    nowId: DummyValue.UUID,
    userId: DummyValue.UUID,
    afterCreateId: DummyValue.UUID,
};
const dummyQueryOptions = {
    nowId: DummyValue.UUID,
    userId: DummyValue.UUID,
    ack: {
        updateId: DummyValue.UUID,
    },
};
let SyncRepository = class SyncRepository {
    db;
    album;
    albumAsset;
    albumAssetExif;
    albumToAsset;
    albumUser;
    asset;
    assetExif;
    assetEdit;
    assetFace;
    assetMetadata;
    assetOcr;
    authUser;
    memory;
    memoryToAsset;
    partner;
    partnerAsset;
    partnerAssetExif;
    partnerStack;
    person;
    personGroup;
    stack;
    user;
    userMetadata;
    constructor(db) {
        this.db = db;
        this.album = new AlbumSync(this.db);
        this.albumAsset = new AlbumAssetSync(this.db);
        this.albumAssetExif = new AlbumAssetExifSync(this.db);
        this.albumToAsset = new AlbumToAssetSync(this.db);
        this.albumUser = new AlbumUserSync(this.db);
        this.asset = new AssetSync(this.db);
        this.assetExif = new AssetExifSync(this.db);
        this.assetEdit = new AssetEditSync(this.db);
        this.assetFace = new AssetFaceSync(this.db);
        this.assetMetadata = new AssetMetadataSync(this.db);
        this.assetOcr = new AssetOcrSync(this.db);
        this.authUser = new AuthUserSync(this.db);
        this.memory = new MemorySync(this.db);
        this.memoryToAsset = new MemoryToAssetSync(this.db);
        this.partner = new PartnerSync(this.db);
        this.partnerAsset = new PartnerAssetsSync(this.db);
        this.partnerAssetExif = new PartnerAssetExifsSync(this.db);
        this.partnerStack = new PartnerStackSync(this.db);
        this.person = new PersonSync(this.db);
        this.personGroup = new PersonGroupSync(this.db);
        this.stack = new StackSync(this.db);
        this.user = new UserSync(this.db);
        this.userMetadata = new UserMetadataSync(this.db);
    }
};
SyncRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], SyncRepository);
export { SyncRepository };
export class BaseSync {
    db;
    constructor(db) {
        this.db = db;
    }
    backfillQuery(t, { nowId, beforeUpdateId, afterUpdateId }) {
        const { table, ref } = this.db.dynamic;
        const updateIdRef = ref(`${t}.updateId`);
        return this.db
            .selectFrom(table(t).as(t))
            .where(updateIdRef, '<', nowId)
            .where(updateIdRef, '<=', beforeUpdateId)
            .$if(!!afterUpdateId, (qb) => qb.where(updateIdRef, '>', afterUpdateId))
            .orderBy(updateIdRef, 'asc');
    }
    auditQuery(t, { nowId, ack }) {
        const { table, ref } = this.db.dynamic;
        const idRef = ref(`${t}.id`);
        return this.db
            .selectFrom(table(t).as(t))
            .where(idRef, '<', nowId)
            .$if(!!ack, (qb) => qb.where(idRef, '>', ack.updateId))
            .orderBy(idRef, 'asc');
    }
    auditCleanup(t, days) {
        const { table, ref } = this.db.dynamic;
        return this.db
            .deleteFrom(table(t).as(t))
            .where(ref(`${t}.deletedAt`), '<', sql.raw(`now() - interval '${days} days'`))
            .execute();
    }
    upsertQuery(t, { nowId, ack }) {
        const { table, ref } = this.db.dynamic;
        const updateIdRef = ref(`${t}.updateId`);
        return this.db
            .selectFrom(table(t).as(t))
            .where(updateIdRef, '<', nowId)
            .$if(!!ack, (qb) => qb.where(updateIdRef, '>', ack.updateId))
            .orderBy(updateIdRef, 'asc');
    }
}
class AlbumSync extends BaseSync {
    getCreatedAfter({ nowId, userId, afterCreateId }) {
        return this.db
            .selectFrom('album_user')
            .select(['albumId as id', 'createId'])
            .where('userId', '=', userId)
            .$if(!!afterCreateId, (qb) => qb.where('createId', '>=', afterCreateId))
            .where('createId', '<', nowId)
            .orderBy('createId', 'asc')
            .execute();
    }
    getDeletes(options) {
        return this.auditQuery('album_audit', options)
            .select(['id', 'albumId'])
            .where('userId', '=', options.userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('album_audit', daysAgo);
    }
    getUpserts(options) {
        const userId = options.userId;
        return this.upsertQuery('album', options)
            .distinctOn(['album.id', 'album.updateId'])
            .leftJoin('album_user as album_users', 'album.id', 'album_users.albumId')
            .where('album_users.userId', '=', userId)
            .select([
            'album.id',
            'album.albumName as name',
            'album.description',
            'album.createdAt',
            'album.updatedAt',
            'album.albumThumbnailAssetId as thumbnailAssetId',
            'album.isActivityEnabled',
            'album.order',
            'album.updateId',
        ])
            .stream();
    }
    async getAlbumUsers(albumId) {
        return this.db.selectFrom('album_user').select(['userId', 'role']).where('albumId', '=', albumId).execute();
    }
}
__decorate([
    GenerateSql({ params: [dummyCreateAfterOptions] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumSync.prototype, "getCreatedAfter", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumSync.prototype, "getUpserts", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AlbumSync.prototype, "getAlbumUsers", null);
class AlbumAssetSync extends BaseSync {
    getBackfill(options, albumId, userId) {
        return this.backfillQuery('album_asset', options)
            .innerJoin('asset', 'asset.id', 'album_asset.assetId')
            .select(columns.syncAlbumAsset)
            .select((eb) => eb
            .case()
            .when('asset.ownerId', '=', userId)
            .then(eb.ref('asset.isFavorite'))
            .else(eb.val(false))
            .end()
            .as('isFavorite'))
            .select('album_asset.updateId')
            .where('album_asset.albumId', '=', albumId)
            .stream();
    }
    getUpdates(options, albumToAssetAck) {
        const userId = options.userId;
        return this.upsertQuery('asset', options)
            .innerJoin('album_asset', 'album_asset.assetId', 'asset.id')
            .select(columns.syncAlbumAsset)
            .select((eb) => eb
            .case()
            .when('asset.ownerId', '=', userId)
            .then(eb.ref('asset.isFavorite'))
            .else(eb.val(false))
            .end()
            .as('isFavorite'))
            .select('asset.updateId')
            .where('album_asset.updateId', '<=', albumToAssetAck.updateId)
            .innerJoin('album_user', 'album_user.albumId', 'album_asset.albumId')
            .where('album_user.userId', '=', userId)
            .stream();
    }
    getCreates(options) {
        const userId = options.userId;
        return this.upsertQuery('album_asset', options)
            .select('album_asset.updateId')
            .innerJoin('asset', 'asset.id', 'album_asset.assetId')
            .select(columns.syncAlbumAsset)
            .select((eb) => eb
            .case()
            .when('asset.ownerId', '=', userId)
            .then(eb.ref('asset.isFavorite'))
            .else(eb.val(false))
            .end()
            .as('isFavorite'))
            .innerJoin('album_user', 'album_user.albumId', 'album_asset.albumId')
            .where('album_user.userId', '=', userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyBackfillOptions, DummyValue.UUID, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], AlbumAssetSync.prototype, "getBackfill", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions, { updateId: DummyValue.UUID }], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], AlbumAssetSync.prototype, "getUpdates", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumAssetSync.prototype, "getCreates", null);
class AlbumAssetExifSync extends BaseSync {
    getBackfill(options, albumId) {
        return this.backfillQuery('album_asset', options)
            .innerJoin('asset_exif', 'asset_exif.assetId', 'album_asset.assetId')
            .select(columns.syncAssetExif)
            .select('album_asset.updateId')
            .where('album_asset.albumId', '=', albumId)
            .stream();
    }
    getUpdates(options, albumToAssetAck) {
        const userId = options.userId;
        return this.upsertQuery('asset_exif', options)
            .innerJoin('album_asset', 'album_asset.assetId', 'asset_exif.assetId')
            .select(columns.syncAssetExif)
            .select('asset_exif.updateId')
            .where('album_asset.updateId', '<=', albumToAssetAck.updateId)
            .innerJoin('album_user', 'album_user.albumId', 'album_asset.albumId')
            .where('album_user.userId', '=', userId)
            .stream();
    }
    getCreates(options) {
        const userId = options.userId;
        return this.upsertQuery('album_asset', options)
            .select('album_asset.updateId')
            .innerJoin('asset_exif', 'asset_exif.assetId', 'album_asset.assetId')
            .select(columns.syncAssetExif)
            .innerJoin('album', 'album.id', 'album_asset.albumId')
            .leftJoin('album_user', 'album_user.albumId', 'album_asset.albumId')
            .where('album_user.userId', '=', userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyBackfillOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AlbumAssetExifSync.prototype, "getBackfill", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions, { updateId: DummyValue.UUID }], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], AlbumAssetExifSync.prototype, "getUpdates", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumAssetExifSync.prototype, "getCreates", null);
class AlbumToAssetSync extends BaseSync {
    getBackfill(options, albumId) {
        return this.backfillQuery('album_asset', options)
            .select(['album_asset.assetId as assetId', 'album_asset.albumId as albumId', 'album_asset.updateId'])
            .where('album_asset.albumId', '=', albumId)
            .stream();
    }
    getDeletes(options) {
        const userId = options.userId;
        return this.auditQuery('album_asset_audit', options)
            .select(['id', 'assetId', 'albumId'])
            .where((eb) => eb('albumId', 'in', eb.selectFrom('album_user').select(['album_user.albumId as id']).where('album_user.userId', '=', userId)))
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('album_asset_audit', daysAgo);
    }
    getUpserts(options) {
        const userId = options.userId;
        return this.upsertQuery('album_asset', options)
            .select(['album_asset.assetId as assetId', 'album_asset.albumId as albumId', 'album_asset.updateId'])
            .innerJoin('album_user', 'album_user.albumId', 'album_asset.albumId')
            .where('album_user.userId', '=', userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyBackfillOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AlbumToAssetSync.prototype, "getBackfill", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumToAssetSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumToAssetSync.prototype, "getUpserts", null);
class AlbumUserSync extends BaseSync {
    getBackfill(options, albumId) {
        return this.backfillQuery('album_user', options)
            .select(columns.syncAlbumUser)
            .select('album_user.updateId')
            .where('albumId', '=', albumId)
            .stream();
    }
    getDeletes(options) {
        const userId = options.userId;
        return this.auditQuery('album_user_audit', options)
            .select(['id', 'userId', 'albumId'])
            .where((eb) => eb('albumId', 'in', eb.selectFrom('album_user').select(['album_user.albumId as id']).where('album_user.userId', '=', userId)))
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('album_user_audit', daysAgo);
    }
    getUpserts(options) {
        const userId = options.userId;
        return this.upsertQuery('album_user', options)
            .select(columns.syncAlbumUser)
            .select('album_user.updateId')
            .where((eb) => eb('album_user.albumId', 'in', eb
            .selectFrom('album_user as albumUsers')
            .select(['albumUsers.albumId as id'])
            .where('albumUsers.userId', '=', userId)))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyBackfillOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AlbumUserSync.prototype, "getBackfill", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumUserSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumUserSync.prototype, "getUpserts", null);
class AssetSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('asset_audit', options)
            .select(['id', 'assetId'])
            .where('ownerId', '=', options.userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('asset_audit', daysAgo);
    }
    getUpserts(options) {
        return this.upsertQuery('asset', options)
            .select(columns.syncAsset)
            .select('asset.updateId')
            .where('ownerId', '=', options.userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetSync.prototype, "getUpserts", null);
class AuthUserSync extends BaseSync {
    getUpserts(options) {
        return this.upsertQuery('user', options)
            .select(columns.syncUser)
            .select(['isAdmin', 'pinCode', 'oauthId', 'storageLabel', 'quotaSizeInBytes', 'quotaUsageInBytes'])
            .where('id', '=', options.userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthUserSync.prototype, "getUpserts", null);
class PersonSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('person_audit', options)
            .select(['id', 'personGroupId as personId'])
            .where('ownerId', '=', options.userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('person_audit', daysAgo);
    }
    getUpserts(options) {
        return this.upsertQuery('person', options)
            .select([
            'personGroupId as id',
            'createdAt',
            'updatedAt',
            'ownerId',
            'name',
            'birthDate',
            'isHidden',
            'isFavorite',
            'color',
            'updateId',
            'faceAssetId',
        ])
            .where('ownerId', '=', options.userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonSync.prototype, "getUpserts", null);
class PersonGroupSync extends BaseSync {
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('person_group_audit', daysAgo);
    }
}
class AssetFaceSync extends BaseSync {
    getDeletesV2(options) {
        return this.auditQuery('asset_face_audit', options)
            .select(['asset_face_audit.id', 'assetFaceId'])
            .leftJoin('asset', 'asset.id', 'asset_face_audit.assetId')
            .where('asset.ownerId', '=', options.userId)
            .stream();
    }
    getDeletesV3(options) {
        return this.auditQuery('asset_face_audit', options)
            .select(['asset_face_audit.id', 'assetFaceId'])
            .innerJoin('asset', 'asset.id', 'asset_face_audit.assetId')
            .innerJoin('user as owner', 'owner.id', 'asset.ownerId')
            .where('owner.clusterGroupId', '=', ({ selectFrom }) => selectFrom('user').select('user.clusterGroupId').where('user.id', '=', options.userId))
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('asset_face_audit', daysAgo);
    }
    getUpsertsV2(options) {
        return this.upsertQuery('asset_face', options)
            .select(columns.syncAssetFace)
            .select('asset_face.updateId')
            .leftJoin('asset', 'asset.id', 'asset_face.assetId')
            .where('asset.ownerId', '=', options.userId)
            .stream();
    }
    getUpsertsV3(options) {
        return this.upsertQuery('asset_face', options)
            .select(columns.syncAssetFace)
            .select('asset_face.updateId')
            .innerJoin('asset', 'asset.id', 'asset_face.assetId')
            .innerJoin('user as owner', 'owner.id', 'asset.ownerId')
            .where('owner.clusterGroupId', '=', ({ selectFrom }) => selectFrom('user').select('user.clusterGroupId').where('user.id', '=', options.userId))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetFaceSync.prototype, "getDeletesV2", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetFaceSync.prototype, "getDeletesV3", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetFaceSync.prototype, "getUpsertsV2", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetFaceSync.prototype, "getUpsertsV3", null);
class AssetExifSync extends BaseSync {
    getUpserts(options) {
        return this.upsertQuery('asset_exif', options)
            .select(columns.syncAssetExif)
            .select('asset_exif.updateId')
            .where('assetId', 'in', (eb) => eb.selectFrom('asset').select('id').where('ownerId', '=', options.userId))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetExifSync.prototype, "getUpserts", null);
class AssetEditSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('asset_edit_audit', options)
            .select(['asset_edit_audit.id', 'editId'])
            .innerJoin('asset', 'asset.id', 'asset_edit_audit.assetId')
            .where('asset.ownerId', '=', options.userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('asset_edit_audit', daysAgo);
    }
    getUpserts(options) {
        return this.upsertQuery('asset_edit', options)
            .select([...columns.syncAssetEdit, 'asset_edit.updateId'])
            .innerJoin('asset', 'asset.id', 'asset_edit.assetId')
            .where('asset.ownerId', '=', options.userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetEditSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetEditSync.prototype, "getUpserts", null);
class MemorySync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('memory_audit', options)
            .select(['id', 'memoryId'])
            .where('userId', '=', options.userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('memory_audit', daysAgo);
    }
    getUpserts(options) {
        return this.upsertQuery('memory', options)
            .select([
            'id',
            'createdAt',
            'updatedAt',
            'deletedAt',
            'ownerId',
            'type',
            'data',
            'isSaved',
            'memoryAt',
            'seenAt',
            'showAt',
            'hideAt',
        ])
            .select('updateId')
            .where('ownerId', '=', options.userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MemorySync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MemorySync.prototype, "getUpserts", null);
class MemoryToAssetSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('memory_asset_audit', options)
            .select(['id', 'memoryId', 'assetId'])
            .where('memoryId', 'in', (eb) => eb.selectFrom('memory').select('id').where('ownerId', '=', options.userId))
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('memory_asset_audit', daysAgo);
    }
    getUpsertsV1(options) {
        return this.upsertQuery('memory_asset', options)
            .select(['memoriesId as memoryId', 'assetId as assetId'])
            .select('updateId')
            .where('memoriesId', 'in', (eb) => eb
            .selectFrom('memory')
            .select('id')
            .where('ownerId', '=', options.userId)
            .where('type', '=', sql.lit(MemoryType.OnThisDay)))
            .stream();
    }
    getUpserts(options) {
        return this.upsertQuery('memory_asset', options)
            .select(['memoriesId as memoryId', 'assetId as assetId'])
            .select('updateId')
            .where('memoriesId', 'in', (eb) => eb.selectFrom('memory').select('id').where('ownerId', '=', options.userId))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MemoryToAssetSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MemoryToAssetSync.prototype, "getUpsertsV1", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MemoryToAssetSync.prototype, "getUpserts", null);
class PartnerSync extends BaseSync {
    getCreatedAfter({ nowId, userId, afterCreateId }) {
        return this.db
            .selectFrom('partner')
            .select(['sharedById', 'createId'])
            .where('sharedWithId', '=', userId)
            .$if(!!afterCreateId, (qb) => qb.where('createId', '>=', afterCreateId))
            .where('createId', '<', nowId)
            .orderBy('partner.createId', 'asc')
            .execute();
    }
    getDeletes(options) {
        const userId = options.userId;
        return this.auditQuery('partner_audit', options)
            .select(['id', 'sharedById', 'sharedWithId'])
            .where((eb) => eb.or([eb('sharedById', '=', userId), eb('sharedWithId', '=', userId)]))
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('partner_audit', daysAgo);
    }
    getUpserts(options) {
        const userId = options.userId;
        return this.upsertQuery('partner', options)
            .select(['sharedById', 'sharedWithId', 'inTimeline', 'updateId'])
            .where((eb) => eb.or([eb('sharedById', '=', userId), eb('sharedWithId', '=', userId)]))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyCreateAfterOptions] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerSync.prototype, "getCreatedAfter", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerSync.prototype, "getUpserts", null);
class PartnerAssetsSync extends BaseSync {
    getBackfill(options, partnerId) {
        return this.backfillQuery('asset', options)
            .select(columns.syncPartnerAsset)
            .select(sql.val(false).as('isFavorite'))
            .select('asset.updateId')
            .where('ownerId', '=', partnerId)
            .stream();
    }
    getDeletes(options) {
        return this.auditQuery('asset_audit', options)
            .select(['id', 'assetId'])
            .where('ownerId', 'in', (eb) => eb.selectFrom('partner').select(['sharedById']).where('sharedWithId', '=', options.userId))
            .stream();
    }
    getUpserts(options) {
        return this.upsertQuery('asset', options)
            .select(columns.syncPartnerAsset)
            .select(sql.val(false).as('isFavorite'))
            .select('asset.updateId')
            .where('ownerId', 'in', (eb) => eb.selectFrom('partner').select(['sharedById']).where('sharedWithId', '=', options.userId))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyBackfillOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], PartnerAssetsSync.prototype, "getBackfill", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerAssetsSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerAssetsSync.prototype, "getUpserts", null);
class PartnerAssetExifsSync extends BaseSync {
    getBackfill(options, partnerId) {
        return this.backfillQuery('asset_exif', options)
            .select(columns.syncAssetExif)
            .select('asset_exif.updateId')
            .innerJoin('asset', 'asset.id', 'asset_exif.assetId')
            .where('asset.ownerId', '=', partnerId)
            .stream();
    }
    getUpserts(options) {
        return this.upsertQuery('asset_exif', options)
            .select(columns.syncAssetExif)
            .select('asset_exif.updateId')
            .where('assetId', 'in', (eb) => eb
            .selectFrom('asset')
            .select('id')
            .where('ownerId', 'in', (eb) => eb.selectFrom('partner').select(['sharedById']).where('sharedWithId', '=', options.userId)))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyBackfillOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], PartnerAssetExifsSync.prototype, "getBackfill", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerAssetExifsSync.prototype, "getUpserts", null);
class StackSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('stack_audit', options)
            .select(['id', 'stackId'])
            .where('userId', '=', options.userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('stack_audit', daysAgo);
    }
    getUpserts(options) {
        return this.upsertQuery('stack', options)
            .select(columns.syncStack)
            .select('updateId')
            .where('ownerId', '=', options.userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StackSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StackSync.prototype, "getUpserts", null);
class PartnerStackSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('stack_audit', options)
            .select(['id', 'stackId'])
            .where('userId', 'in', (eb) => eb.selectFrom('partner').select(['sharedById']).where('sharedWithId', '=', options.userId))
            .stream();
    }
    getBackfill(options, partnerId) {
        return this.backfillQuery('stack', options)
            .select(columns.syncStack)
            .select('updateId')
            .where('ownerId', '=', partnerId)
            .stream();
    }
    getUpserts(options) {
        return this.upsertQuery('stack', options)
            .select(columns.syncStack)
            .select('updateId')
            .where('ownerId', 'in', (eb) => eb.selectFrom('partner').select(['sharedById']).where('sharedWithId', '=', options.userId))
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerStackSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyBackfillOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], PartnerStackSync.prototype, "getBackfill", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PartnerStackSync.prototype, "getUpserts", null);
class UserSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('user_audit', options).select(['id', 'userId']).stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('user_audit', daysAgo);
    }
    getUpserts(options) {
        return this.upsertQuery('user', options).select(columns.syncUser).stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserSync.prototype, "getUpserts", null);
class UserMetadataSync extends BaseSync {
    getDeletes(options) {
        return this.auditQuery('user_metadata_audit', options)
            .select(['id', 'userId', 'key'])
            .where('userId', '=', options.userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('user_metadata_audit', daysAgo);
    }
    getUpserts(options) {
        return this.upsertQuery('user_metadata', options)
            .select(['userId', 'key', 'value', 'updateId'])
            .where('userId', '=', options.userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserMetadataSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserMetadataSync.prototype, "getUpserts", null);
class AssetMetadataSync extends BaseSync {
    getDeletes(options, userId) {
        return this.auditQuery('asset_metadata_audit', options)
            .select(['asset_metadata_audit.id', 'assetId', 'key'])
            .leftJoin('asset', 'asset.id', 'asset_metadata_audit.assetId')
            .where('asset.ownerId', '=', userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('asset_metadata_audit', daysAgo);
    }
    getUpserts(options, userId) {
        return this.upsertQuery('asset_metadata', options)
            .select(['assetId', 'key', 'value', 'asset_metadata.updateId'])
            .innerJoin('asset', 'asset.id', 'asset_metadata.assetId')
            .where('asset.ownerId', '=', userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AssetMetadataSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AssetMetadataSync.prototype, "getUpserts", null);
class AssetOcrSync extends BaseSync {
    getDeletes(options, userId) {
        return this.auditQuery('asset_ocr_audit', options)
            .select(['asset_ocr_audit.id', 'asset_ocr_audit.assetId', 'asset_ocr_audit.deletedAt'])
            .leftJoin('asset', 'asset.id', 'asset_ocr_audit.assetId')
            .where('asset.ownerId', '=', userId)
            .stream();
    }
    cleanupAuditTable(daysAgo) {
        return this.auditCleanup('asset_ocr_audit', daysAgo);
    }
    getUpserts(options, userId) {
        return this.upsertQuery('asset_ocr', options)
            .select(columns.syncAssetOcr)
            .innerJoin('asset', 'asset.id', 'asset_ocr.assetId')
            .where('asset.ownerId', '=', userId)
            .stream();
    }
}
__decorate([
    GenerateSql({ params: [dummyQueryOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AssetOcrSync.prototype, "getDeletes", null);
__decorate([
    GenerateSql({ params: [dummyQueryOptions, DummyValue.UUID], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AssetOcrSync.prototype, "getUpserts", null);
//# sourceMappingURL=sync.repository.js.map
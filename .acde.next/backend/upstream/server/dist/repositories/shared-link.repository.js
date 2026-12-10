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
import { sql, } from 'kysely';
import { jsonArrayFrom, jsonObjectFrom } from 'kysely/helpers/postgres';
import { omit } from 'lodash-es';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { ChunkedArray, DummyValue, GenerateSql } from "../decorators.js";
import { AlbumUserRole, SharedLinkType } from "../enum.js";
import { anyUuid, dummy } from "../utils/database.js";
const withSharedAssets = (eb) => {
    return eb
        .selectFrom('shared_link_asset')
        .whereRef('shared_link.id', '=', 'shared_link_asset.sharedLinkId')
        .innerJoin('asset', 'asset.id', 'shared_link_asset.assetId')
        .where('asset.deletedAt', 'is', null)
        .selectAll('asset')
        .orderBy('asset.fileCreatedAt', 'asc');
};
export const withExifInfo = (eb) => {
    return eb
        .selectFrom('asset_exif')
        .select(columns.exif)
        .whereRef('asset_exif.assetId', '=', 'asset.id')
        .as('exifInfo');
};
const withAlbumOwner = (eb) => jsonArrayFrom(eb
    .selectFrom('album_user')
    .innerJoin('user', 'user.id', 'album_user.userId')
    .where('album_user.role', '=', sql.lit(AlbumUserRole.Owner))
    .whereRef('album_user.albumId', '=', 'album.id')
    .select('album_user.role')
    .select((eb) => jsonObjectFrom(eb.selectFrom(dummy).select(columns.user)).$notNull().as('user')))
    .$notNull()
    .as('albumUsers');
const withSharedLinkAlbum = (eb) => {
    return eb
        .selectFrom('album')
        .selectAll('album')
        .whereRef('album.id', '=', 'shared_link.albumId')
        .where('album.deletedAt', 'is', null);
};
let SharedLinkRepository = class SharedLinkRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    get(userId, id) {
        return this.db
            .selectFrom('shared_link')
            .selectAll('shared_link')
            .select((eb) => jsonArrayFrom(withSharedAssets(eb)
            .innerJoinLateral(withExifInfo, (join) => join.onTrue())
            .select((eb) => eb.fn.toJson('exifInfo').as('exifInfo'))).as('assets'))
            .leftJoinLateral((eb) => withSharedLinkAlbum(eb).select(withAlbumOwner).as('album'), (join) => join.onTrue())
            .select((eb) => eb.fn.toJson(eb.table('album')).$castTo().as('album'))
            .where('shared_link.id', '=', id)
            .where('shared_link.userId', '=', userId)
            .where((eb) => eb.or([eb('shared_link.type', '=', SharedLinkType.Individual), eb('album.id', 'is not', null)]))
            .orderBy('shared_link.createdAt', 'desc')
            .executeTakeFirst();
    }
    async getAll({ userId, id, albumId }) {
        const individualLinks = albumId
            ? []
            : await this.db
                .selectFrom('shared_link')
                .select('id')
                .where('userId', '=', userId)
                .where('type', '=', sql.lit(SharedLinkType.Individual))
                .execute();
        return await this.db
            .selectFrom('shared_link')
            .selectAll('shared_link')
            .$if(!albumId, (qb) => qb
            .leftJoin((eb) => eb
            .selectFrom('shared_link_asset')
            .innerJoin('asset', 'asset.id', 'shared_link_asset.assetId')
            .where('shared_link_asset.sharedLinkId', '=', anyUuid(individualLinks.map(({ id }) => id)))
            .where('asset.deletedAt', 'is', null)
            .select((eb) => [
            'shared_link_asset.sharedLinkId',
            eb.fn.min('asset.fileCreatedAt').as('fileCreatedAt'),
        ])
            .groupBy('shared_link_asset.sharedLinkId')
            .as('cover'), (join) => join.onRef('cover.sharedLinkId', '=', 'shared_link.id'))
            .select((eb) => jsonArrayFrom(eb
            .selectFrom('shared_link_asset')
            .innerJoin('asset', 'asset.id', 'shared_link_asset.assetId')
            .whereRef('shared_link_asset.sharedLinkId', '=', 'shared_link.id')
            .whereRef('asset.fileCreatedAt', '=', 'cover.fileCreatedAt')
            .where('asset.deletedAt', 'is', null)
            .selectAll('asset')
            .limit(sql.lit(1))).as('assets')))
            .where('shared_link.userId', '=', userId)
            .leftJoinLateral((eb) => withSharedLinkAlbum(eb).select(withAlbumOwner).as('album'), (join) => join.onTrue())
            .select((eb) => eb.fn.toJson('album').$castTo().as('album'))
            .where((eb) => eb.or([eb('shared_link.type', '=', sql.lit(SharedLinkType.Individual)), eb('album.id', 'is not', null)]))
            .$if(!!albumId, (eb) => eb.where('shared_link.albumId', '=', albumId))
            .$if(!!id, (eb) => eb.where('shared_link.id', '=', id))
            .orderBy('shared_link.createdAt', 'desc')
            .execute();
    }
    getByKey(key) {
        return this.authBuilder().where('shared_link.key', '=', key).executeTakeFirst();
    }
    getBySlug(slug) {
        return this.authBuilder().where('shared_link.slug', '=', slug).executeTakeFirst();
    }
    authBuilder() {
        return this.db
            .selectFrom('shared_link')
            .leftJoin('album', 'album.id', 'shared_link.albumId')
            .where('album.deletedAt', 'is', null)
            .select((eb) => [
            'shared_link.id',
            'shared_link.userId',
            'shared_link.albumId',
            'shared_link.expiresAt',
            'shared_link.showExif',
            'shared_link.allowUpload',
            'shared_link.allowDownload',
            'shared_link.password',
            jsonObjectFrom(eb.selectFrom('user').select(columns.authUser).whereRef('user.id', '=', 'shared_link.userId')).as('user'),
        ])
            .where((eb) => eb.or([eb('shared_link.type', '=', SharedLinkType.Individual), eb('album.id', 'is not', null)]));
    }
    async create(entity) {
        const { id } = await this.db
            .insertInto('shared_link')
            .values(omit(entity, 'assetIds'))
            .returningAll()
            .executeTakeFirstOrThrow();
        if (entity.assetIds && entity.assetIds.length > 0) {
            await this.db
                .insertInto('shared_link_asset')
                .values(entity.assetIds.map((assetId) => ({ assetId, sharedLinkId: id })))
                .execute();
        }
        return this.getSharedLinks(id);
    }
    async update(entity) {
        const { id } = await this.db
            .updateTable('shared_link')
            .set(omit(entity, 'assets', 'album', 'assetIds'))
            .where('shared_link.id', '=', entity.id)
            .returningAll()
            .executeTakeFirstOrThrow();
        if (entity.assetIds && entity.assetIds.length > 0) {
            await this.db
                .insertInto('shared_link_asset')
                .values(entity.assetIds.map((assetId) => ({ assetId, sharedLinkId: id })))
                .execute();
        }
        return this.getSharedLinks(id);
    }
    async remove(id) {
        await this.db.deleteFrom('shared_link').where('shared_link.id', '=', id).execute();
    }
    async addAssets(id, assetIds) {
        if (assetIds.length === 0) {
            return [];
        }
        return await this.db
            .insertInto('shared_link_asset')
            .values(assetIds.map((assetId) => ({ assetId, sharedLinkId: id })))
            .onConflict((oc) => oc.doNothing())
            .returning(['shared_link_asset.assetId'])
            .execute();
    }
    getSharedLinks(id) {
        return this.db
            .selectFrom('shared_link')
            .selectAll('shared_link')
            .where('shared_link.id', '=', id)
            .leftJoin('shared_link_asset', 'shared_link_asset.sharedLinkId', 'shared_link.id')
            .leftJoinLateral((eb) => eb
            .selectFrom('asset')
            .whereRef('asset.id', '=', 'shared_link_asset.assetId')
            .selectAll('asset')
            .innerJoinLateral(withExifInfo, (join) => join.onTrue())
            .as('assets'), (join) => join.onTrue())
            .select((eb) => eb.fn
            .coalesce(eb.fn.jsonAgg('assets').filterWhere('assets.id', 'is not', null), sql `'[]'`)
            .$castTo()
            .as('assets'))
            .groupBy('shared_link.id')
            .executeTakeFirstOrThrow();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SharedLinkRepository.prototype, "get", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID }] }, { name: 'album', params: [{ userId: DummyValue.UUID, albumId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SharedLinkRepository.prototype, "getAll", null);
__decorate([
    GenerateSql({ params: [DummyValue.BUFFER] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Buffer]),
    __metadata("design:returntype", void 0)
], SharedLinkRepository.prototype, "getByKey", null);
__decorate([
    GenerateSql({ params: [DummyValue.BUFFER] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SharedLinkRepository.prototype, "getBySlug", null);
__decorate([
    ChunkedArray({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], SharedLinkRepository.prototype, "addAssets", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SharedLinkRepository.prototype, "getSharedLinks", null);
SharedLinkRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], SharedLinkRepository);
export { SharedLinkRepository };
//# sourceMappingURL=shared-link.repository.js.map
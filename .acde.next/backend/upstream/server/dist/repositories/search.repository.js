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
import z from 'zod';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { AssetType, AssetVisibility, VectorIndex } from "../enum.js";
import { probes } from "./database.repository.js";
import { anyUuid, searchAssetBuilder, searchAssetBuilderLegacy, searchMetadataV3Examples, searchRandomV3Examples, searchSmartV3Examples, searchStatisticsV3Examples, withExifInner, withSearchOrder, } from "../utils/database.js";
import { paginationHelper } from "../utils/pagination.js";
let SearchRepository = class SearchRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async searchMetadata(pagination, options) {
        const orderDirection = (options.orderDirection?.toLowerCase() || 'desc');
        const items = await searchAssetBuilderLegacy(this.db, options)
            .select(columns.searchAsset)
            .orderBy('asset.fileCreatedAt', orderDirection)
            .orderBy('asset.id', orderDirection)
            .limit(pagination.size + 1)
            .offset((pagination.page - 1) * pagination.size)
            .execute();
        return paginationHelper(items, pagination.size);
    }
    searchStatistics(options) {
        return searchAssetBuilderLegacy(this.db, options)
            .select((qb) => qb.fn.countAll().as('total'))
            .executeTakeFirstOrThrow();
    }
    async searchRandom(size, options) {
        return searchAssetBuilderLegacy(this.db, options)
            .select(columns.searchAsset)
            .orderBy(sql `random()`)
            .limit(size)
            .execute();
    }
    searchLargeAssets(size, options) {
        const orderDirection = (options.orderDirection?.toLowerCase() || 'desc');
        return searchAssetBuilderLegacy(this.db, options)
            .select(columns.searchAsset)
            .$call(withExifInner)
            .$if(options.visibility !== AssetVisibility.Hidden, (qb) => qb.where('asset.visibility', '!=', sql.lit(AssetVisibility.Hidden)))
            .where('asset_exif.fileSizeInByte', '>', options.minFileSize || 0)
            .orderBy('asset_exif.fileSizeInByte', orderDirection)
            .limit(size)
            .execute();
    }
    searchSmart(pagination, options) {
        if (!z.int().min(1).max(1000).safeParse(pagination.size).success) {
            throw new Error(`Invalid value for 'size': ${pagination.size}`);
        }
        return this.db.transaction().execute(async (trx) => {
            await sql `set local vchordrq.probes = ${sql.lit(probes[VectorIndex.Clip])}`.execute(trx);
            const items = await searchAssetBuilderLegacy(trx, options)
                .select(columns.searchAsset)
                .innerJoin('smart_search', 'asset.id', 'smart_search.assetId')
                .orderBy(sql `smart_search.embedding <=> ${options.embedding}`)
                .orderBy('asset.id', 'asc')
                .limit(pagination.size + 1)
                .offset((pagination.page - 1) * pagination.size)
                .execute();
            return paginationHelper(items, pagination.size);
        });
    }
    async getEmbedding(assetId) {
        return this.db.selectFrom('smart_search').selectAll().where('assetId', '=', assetId).executeTakeFirst();
    }
    searchFaces({ clusterGroupId, embedding, numResults, maxDistance, hasPerson, minBirthDate }) {
        if (!z.int().min(1).max(1000).safeParse(numResults).success) {
            throw new Error(`Invalid value for 'numResults': ${numResults}`);
        }
        return this.db.transaction().execute(async (trx) => {
            await sql `set local vchordrq.probes = ${sql.lit(probes[VectorIndex.Face])}`.execute(trx);
            return await trx
                .with('cte', (qb) => qb
                .selectFrom('asset_face')
                .innerJoin('asset', 'asset.id', 'asset_face.assetId')
                .innerJoin('face_search', 'face_search.faceId', 'asset_face.id')
                .select([
                'asset_face.id',
                'asset_face.personGroupId',
                sql `face_search.embedding <=> ${embedding}`.as('distance'),
            ])
                .where('asset.ownerId', 'in', (eb) => eb.selectFrom('user').select('user.id').where('user.clusterGroupId', '=', clusterGroupId))
                .where('asset.deletedAt', 'is', null)
                .$if(!!hasPerson, (qb) => qb.where('asset_face.personGroupId', 'is not', null))
                .$if(!!minBirthDate, (qb) => qb.where((eb) => eb.not(eb.exists(eb
                .selectFrom('person')
                .select('person.personGroupId')
                .whereRef('person.personGroupId', '=', 'asset_face.personGroupId')
                .where('person.birthDate', '>', minBirthDate)))))
                .orderBy('distance')
                .limit(numResults))
                .selectFrom('cte')
                .selectAll()
                .where('cte.distance', '<=', maxDistance)
                .execute();
        });
    }
    searchPlaces(placeName) {
        return this.db
            .selectFrom('geodata_places')
            .selectAll()
            .where(() => sql `
            f_unaccent(name) %>> f_unaccent(${placeName}) or
            f_unaccent("admin2Name") %>> f_unaccent(${placeName}) or
            f_unaccent("admin1Name") %>> f_unaccent(${placeName}) or
            f_unaccent("alternateNames") %>> f_unaccent(${placeName})
          `)
            .orderBy(sql `
          coalesce(f_unaccent(name) <->>> f_unaccent(${placeName}), 0.1) +
          coalesce(f_unaccent("admin2Name") <->>> f_unaccent(${placeName}), 0.1) +
          coalesce(f_unaccent("admin1Name") <->>> f_unaccent(${placeName}), 0.1) +
          coalesce(f_unaccent("alternateNames") <->>> f_unaccent(${placeName}), 0.1)
        `)
            .limit(20)
            .execute();
    }
    getAssetsByCity(userIds) {
        return this.db
            .withRecursive('cte', (qb) => {
            const base = qb
                .selectFrom('asset_exif')
                .select(['city', 'assetId'])
                .innerJoin('asset', 'asset.id', 'asset_exif.assetId')
                .where('asset.ownerId', '=', anyUuid(userIds))
                .where('asset.visibility', '=', AssetVisibility.Timeline)
                .where('asset.type', '=', AssetType.Image)
                .where('asset.deletedAt', 'is', null)
                .orderBy('city')
                .limit(1);
            const recursive = qb
                .selectFrom('cte')
                .select(['l.city', 'l.assetId'])
                .innerJoinLateral((qb) => qb
                .selectFrom('asset_exif')
                .select(['city', 'assetId'])
                .innerJoin('asset', 'asset.id', 'asset_exif.assetId')
                .where('asset.ownerId', '=', anyUuid(userIds))
                .where('asset.visibility', '=', AssetVisibility.Timeline)
                .where('asset.type', '=', AssetType.Image)
                .where('asset.deletedAt', 'is', null)
                .whereRef('asset_exif.city', '>', 'cte.city')
                .orderBy('city')
                .limit(1)
                .as('l'), (join) => join.onTrue());
            return sql `(${base} union all ${recursive})`;
        })
            .selectFrom('asset')
            .innerJoin('asset_exif', 'asset.id', 'asset_exif.assetId')
            .innerJoin('cte', 'asset.id', 'cte.assetId')
            .select(columns.searchAsset)
            .select((eb) => eb
            .fn('to_jsonb', [eb.table('asset_exif')])
            .$castTo()
            .as('exifInfo'))
            .orderBy('asset_exif.city')
            .execute();
    }
    async upsert(assetId, embedding) {
        await this.db
            .insertInto('smart_search')
            .values({ assetId, embedding })
            .onConflict((oc) => oc.column('assetId').doUpdateSet((eb) => ({ embedding: eb.ref('excluded.embedding') })))
            .execute();
    }
    async getCountries(userIds) {
        const res = await this.getExifField('country', userIds).execute();
        return res.map((row) => row.country);
    }
    async getStates(userIds, { country }) {
        const res = await this.getExifField('state', userIds)
            .$if(!!country, (qb) => qb.where('country', '=', country))
            .execute();
        return res.map((row) => row.state);
    }
    async getCities(userIds, { country, state }) {
        const res = await this.getExifField('city', userIds)
            .$if(!!country, (qb) => qb.where('country', '=', country))
            .$if(!!state, (qb) => qb.where('state', '=', state))
            .execute();
        return res.map((row) => row.city);
    }
    async getCameraMakes(userIds, { model, lensModel }) {
        const res = await this.getExifField('make', userIds)
            .$if(!!model, (qb) => qb.where('model', '=', model))
            .$if(!!lensModel, (qb) => qb.where('lensModel', '=', lensModel))
            .execute();
        return res.map((row) => row.make);
    }
    async getCameraModels(userIds, { make, lensModel }) {
        const res = await this.getExifField('model', userIds)
            .$if(!!make, (qb) => qb.where('make', '=', make))
            .$if(!!lensModel, (qb) => qb.where('lensModel', '=', lensModel))
            .execute();
        return res.map((row) => row.model);
    }
    async getCameraLensModels(userIds, { make, model }) {
        const res = await this.getExifField('lensModel', userIds)
            .$if(!!make, (qb) => qb.where('make', '=', make))
            .$if(!!model, (qb) => qb.where('model', '=', model))
            .execute();
        return res.map((row) => row.lensModel);
    }
    async searchMetadataV3(pagination, options, scope) {
        const items = await withSearchOrder(searchAssetBuilder(this.db, options, scope), options.order)
            .select(columns.searchAsset)
            .limit(pagination.take + 1)
            .offset(pagination.skip ?? 0)
            .execute();
        return paginationHelper(items, pagination.take);
    }
    searchRandomV3(size, options, scope) {
        return searchAssetBuilder(this.db, options, scope)
            .select(columns.searchAsset)
            .orderBy(sql `random()`)
            .limit(size)
            .execute();
    }
    searchSmartV3(pagination, options, scope) {
        return this.db.transaction().execute(async (trx) => {
            await sql `set local vchordrq.probes = ${sql.lit(probes[VectorIndex.Clip])}`.execute(trx);
            const items = await searchAssetBuilder(trx, options, scope)
                .select(columns.searchAsset)
                .innerJoin('smart_search', 'asset.id', 'smart_search.assetId')
                .orderBy(sql `smart_search.embedding <=> ${options.embedding}`)
                .orderBy('asset.id', 'asc')
                .limit(pagination.take + 1)
                .offset(pagination.skip ?? 0)
                .execute();
            return paginationHelper(items, pagination.take);
        });
    }
    searchStatisticsV3(options, scope) {
        return searchAssetBuilder(this.db, options, scope)
            .select((qb) => qb.fn.countAll().as('total'))
            .executeTakeFirstOrThrow();
    }
    getExifField(field, userIds) {
        return this.db
            .selectFrom('asset_exif')
            .select(field)
            .distinctOn(field)
            .innerJoin('asset', 'asset.id', 'asset_exif.assetId')
            .where('ownerId', '=', anyUuid(userIds))
            .where('visibility', '=', AssetVisibility.Timeline)
            .where('deletedAt', 'is', null)
            .where(field, 'is not', null)
            .where(field, '!=', '');
    }
};
__decorate([
    GenerateSql({
        params: [
            { page: 1, size: 100 },
            {
                takenAfter: DummyValue.DATE,
                lensModel: DummyValue.STRING,
                withStacked: true,
                isFavorite: true,
                userIds: [DummyValue.UUID],
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "searchMetadata", null);
__decorate([
    GenerateSql({
        params: [
            {
                takenAfter: DummyValue.DATE,
                lensModel: DummyValue.STRING,
                isFavorite: true,
                userIds: [DummyValue.UUID],
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "searchStatistics", null);
__decorate([
    GenerateSql({
        params: [
            100,
            {
                takenAfter: DummyValue.DATE,
                lensModel: DummyValue.STRING,
                withStacked: true,
                isFavorite: true,
                userIds: [DummyValue.UUID],
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "searchRandom", null);
__decorate([
    GenerateSql({
        params: [
            100,
            {
                takenAfter: DummyValue.DATE,
                lensModel: DummyValue.STRING,
                withStacked: true,
                isFavorite: true,
                userIds: [DummyValue.UUID],
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "searchLargeAssets", null);
__decorate([
    GenerateSql({
        params: [
            { page: 1, size: 200 },
            {
                takenAfter: DummyValue.DATE,
                embedding: DummyValue.VECTOR,
                lensModel: DummyValue.STRING,
                withStacked: true,
                isFavorite: true,
                userIds: [DummyValue.UUID],
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "searchSmart", null);
__decorate([
    GenerateSql({
        params: [DummyValue.UUID],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "getEmbedding", null);
__decorate([
    GenerateSql({
        params: [
            {
                userIds: [DummyValue.UUID],
                embedding: DummyValue.VECTOR,
                numResults: 10,
                maxDistance: 0.6,
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "searchFaces", null);
__decorate([
    GenerateSql({ params: [DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "searchPlaces", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "getAssetsByCity", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID], DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "getStates", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID], DummyValue.STRING, DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "getCities", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID], DummyValue.STRING, DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "getCameraMakes", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID], DummyValue.STRING, DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "getCameraModels", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID], DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "getCameraLensModels", null);
__decorate([
    GenerateSql(...searchMetadataV3Examples),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "searchMetadataV3", null);
__decorate([
    GenerateSql(...searchRandomV3Examples),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", Promise)
], SearchRepository.prototype, "searchRandomV3", null);
__decorate([
    GenerateSql(...searchSmartV3Examples),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "searchSmartV3", null);
__decorate([
    GenerateSql(...searchStatisticsV3Examples),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SearchRepository.prototype, "searchStatisticsV3", null);
SearchRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], SearchRepository);
export { SearchRepository };
//# sourceMappingURL=search.repository.js.map
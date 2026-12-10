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
import { jsonArrayFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { Chunked, DummyValue, GenerateSql } from "../decorators.js";
import { AssetType, VectorIndex } from "../enum.js";
import { probes } from "./database.repository.js";
import { anyUuid, asUuid, withDefaultVisibility } from "../utils/database.js";
const DUPLICATE_SEARCH_LIMIT = 64;
let DuplicateRepository = class DuplicateRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    getAll(userId) {
        return (this.db
            .with('duplicates', (qb) => qb
            .selectFrom('asset')
            .$call(withDefaultVisibility)
            .innerJoinLateral((qb) => qb
            .selectFrom('asset_exif')
            .selectAll('asset')
            .select((eb) => eb.fn
            .toJson('asset_exif')
            .$castTo()
            .as('exifInfo'))
            .select((eb) => jsonArrayFrom(eb
            .selectFrom('tag')
            .select(columns.tag)
            .innerJoin('tag_asset', 'tag.id', 'tag_asset.tagId')
            .whereRef('tag_asset.assetId', '=', 'asset.id')).as('tags'))
            .whereRef('asset_exif.assetId', '=', 'asset.id')
            .as('asset2'), (join) => join.onTrue())
            .select('asset.duplicateId')
            .select((eb) => eb.fn.jsonAgg('asset2').orderBy('asset.localDateTime', 'asc').$castTo().as('assets'))
            .where('asset.ownerId', '=', asUuid(userId))
            .where('asset.duplicateId', 'is not', null)
            .$narrowType()
            .where('asset.deletedAt', 'is', null)
            .where('asset.stackId', 'is', null)
            .groupBy('asset.duplicateId'))
            .selectFrom('duplicates')
            .selectAll()
            .where((eb) => eb(eb.fn('json_array_length', ['assets']), '>', 1))
            .execute());
    }
    async cleanupSingletonGroups(userId) {
        await this.db
            .with('singletons', (qb) => qb
            .selectFrom('asset')
            .select('duplicateId')
            .where('ownerId', '=', asUuid(userId))
            .where('duplicateId', 'is not', null)
            .$narrowType()
            .where('deletedAt', 'is', null)
            .where('stackId', 'is', null)
            .groupBy('duplicateId')
            .having((eb) => eb.fn.count('id'), '=', 1))
            .updateTable('asset')
            .set({ duplicateId: null })
            .from('singletons')
            .whereRef('asset.duplicateId', '=', 'singletons.duplicateId')
            .execute();
    }
    async get(userId, duplicateId) {
        const result = await this.db
            .selectFrom('asset')
            .$call(withDefaultVisibility)
            .innerJoinLateral((qb) => qb
            .selectFrom('asset_exif')
            .selectAll('asset')
            .select((eb) => eb.fn.toJson('asset_exif').as('exifInfo'))
            .select((eb) => jsonArrayFrom(eb
            .selectFrom('tag')
            .select(columns.tag)
            .innerJoin('tag_asset', 'tag.id', 'tag_asset.tagId')
            .whereRef('tag_asset.assetId', '=', 'asset.id')).as('tags'))
            .whereRef('asset_exif.assetId', '=', 'asset.id')
            .as('asset2'), (join) => join.onTrue())
            .select('asset.duplicateId')
            .select((eb) => eb.fn.jsonAgg('asset2').orderBy('asset.localDateTime', 'asc').$castTo().as('assets'))
            .where('asset.ownerId', '=', asUuid(userId))
            .where('asset.duplicateId', '=', asUuid(duplicateId))
            .where('asset.deletedAt', 'is', null)
            .where('asset.stackId', 'is', null)
            .groupBy('asset.duplicateId')
            .executeTakeFirst();
        if (!result || !result.duplicateId) {
            return;
        }
        return { duplicateId: result.duplicateId, assets: result.assets };
    }
    async delete(userId, id) {
        await this.db
            .updateTable('asset')
            .set({ duplicateId: null })
            .where('ownerId', '=', userId)
            .where('duplicateId', '=', id)
            .execute();
    }
    async deleteAll(userId, ids) {
        if (ids.length === 0) {
            return;
        }
        await this.db
            .updateTable('asset')
            .set({ duplicateId: null })
            .where('ownerId', '=', userId)
            .where('duplicateId', 'in', ids)
            .execute();
    }
    search({ assetId, embedding, maxDistance, type, userIds }) {
        return this.db.transaction().execute(async (trx) => {
            await sql `set local vchordrq.probes = ${sql.lit(probes[VectorIndex.Clip])}`.execute(trx);
            return await trx
                .with('cte', (qb) => qb
                .selectFrom('asset')
                .$call(withDefaultVisibility)
                .select([
                'asset.id as assetId',
                'asset.duplicateId',
                sql `smart_search.embedding <=> ${embedding}`.as('distance'),
            ])
                .innerJoin('smart_search', 'asset.id', 'smart_search.assetId')
                .where('asset.ownerId', '=', anyUuid(userIds))
                .where('asset.deletedAt', 'is', null)
                .where('asset.type', '=', type)
                .where('asset.id', '!=', asUuid(assetId))
                .where('asset.stackId', 'is', null)
                .orderBy('distance')
                .limit(DUPLICATE_SEARCH_LIMIT))
                .selectFrom('cte')
                .selectAll()
                .where('cte.distance', '<=', maxDistance)
                .execute();
        });
    }
    async merge(options) {
        await this.db
            .updateTable('asset')
            .set({ duplicateId: options.targetId })
            .where((eb) => eb.or([eb('duplicateId', '=', anyUuid(options.sourceIds)), eb('id', '=', anyUuid(options.assetIds))]))
            .execute();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DuplicateRepository.prototype, "getAll", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DuplicateRepository.prototype, "cleanupSingletonGroups", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], DuplicateRepository.prototype, "get", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], DuplicateRepository.prototype, "delete", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    Chunked({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], DuplicateRepository.prototype, "deleteAll", null);
__decorate([
    GenerateSql({
        params: [
            {
                assetId: DummyValue.UUID,
                embedding: DummyValue.VECTOR,
                maxDistance: 0.6,
                type: AssetType.Image,
                userIds: [DummyValue.UUID],
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DuplicateRepository.prototype, "search", null);
__decorate([
    GenerateSql({
        params: [{ targetDuplicateId: DummyValue.UUID, duplicateIds: [DummyValue.UUID], assetIds: [DummyValue.UUID] }],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DuplicateRepository.prototype, "merge", null);
DuplicateRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], DuplicateRepository);
export { DuplicateRepository };
//# sourceMappingURL=duplicate.repository.js.map
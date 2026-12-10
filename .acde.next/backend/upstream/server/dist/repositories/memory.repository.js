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
import { jsonArrayFrom } from 'kysely/helpers/postgres';
import { DateTime } from 'luxon';
import { InjectKysely } from 'nestjs-kysely';
import { Chunked, ChunkedSet, DummyValue, GenerateSql } from "../decorators.js";
import { MemorySearchDto } from "../dtos/memory.dto.js";
import { AssetFileType, AssetOrderWithRandom, AssetVisibility } from "../enum.js";
import { asLocalTime } from "../utils/date.js";
const asMakeDate = (eb, { year, month, day }) => eb.fn('make_date', [sql `${year}::int`, sql `${month}::int`, sql `${day}::int`]);
let MemoryRepository = class MemoryRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async cleanup() {
        await this.db
            .deleteFrom('memory_asset')
            .using('asset')
            .whereRef('memory_asset.assetId', '=', 'asset.id')
            .where('asset.visibility', '!=', AssetVisibility.Timeline)
            .execute();
        return this.db
            .deleteFrom('memory')
            .where('createdAt', '<', DateTime.now().minus({ days: 30 }).toJSDate())
            .where('isSaved', '=', false)
            .execute();
    }
    searchBuilder(ownerId, dto) {
        return this.db
            .selectFrom('memory')
            .$if(dto.isSaved !== undefined, (qb) => qb.where('isSaved', '=', dto.isSaved))
            .$if(dto.type !== undefined, (qb) => qb.where('type', '=', dto.type))
            .$if(dto.for !== undefined, (qb) => qb
            .where((where) => where.or([where('showAt', 'is', null), where('showAt', '<=', dto.for)]))
            .where((where) => where.or([where('hideAt', 'is', null), where('hideAt', '>=', dto.for)])))
            .$if(dto.isUpcoming !== undefined, (qb) => {
            const now = asLocalTime(DateTime.now());
            return dto.isUpcoming
                ? qb.where('showAt', '>', now)
                : qb.where((where) => where.or([where('showAt', 'is', null), where('showAt', '<=', now)]));
        })
            .where('deletedAt', dto.isTrashed ? 'is not' : 'is', null)
            .where('ownerId', '=', ownerId);
    }
    statistics(ownerId, dto) {
        return this.searchBuilder(ownerId, dto)
            .select((qb) => qb.fn.countAll().as('total'))
            .executeTakeFirstOrThrow();
    }
    search(ownerId, dto) {
        return this.searchBuilder(ownerId, dto)
            .select((eb) => jsonArrayFrom(eb
            .selectFrom('asset')
            .selectAll('asset')
            .innerJoin('memory_asset', 'asset.id', 'memory_asset.assetId')
            .whereRef('memory_asset.memoriesId', '=', 'memory.id')
            .where('asset.visibility', '=', sql.lit(AssetVisibility.Timeline))
            .where('asset.deletedAt', 'is', null)
            .where((eb) => eb.not(eb.exists(eb
            .selectFrom('asset_face')
            .innerJoin('person', (join) => join
            .onRef('person.personGroupId', '=', 'asset_face.personGroupId')
            .onRef('person.ownerId', '=', 'asset.ownerId'))
            .select((eb) => eb.val(1).as('one'))
            .whereRef('asset_face.assetId', '=', 'asset.id')
            .where('person.isHidden', '=', true))))
            .orderBy('asset.fileCreatedAt', 'asc')).as('assets'))
            .selectAll('memory')
            .$call((qb) => {
            if (dto.order === AssetOrderWithRandom.Random) {
                return qb.orderBy(sql `RANDOM()`);
            }
            const direction = (dto.order?.toLowerCase() || 'desc');
            return qb
                .orderBy('showAt', (ob) => (direction === 'asc' ? ob.asc() : ob.desc()).nullsLast())
                .orderBy('memoryAt', direction);
        })
            .$if(dto.id !== undefined, (qb) => qb.where('id', '=', dto.id))
            .$if(dto.size !== undefined, (qb) => qb.limit(dto.size))
            .$if(dto.page !== undefined && dto.size !== undefined, (qb) => qb.offset((dto.page - 1) * dto.size))
            .execute();
    }
    personAssets(ownerId, personGroupId) {
        return this.db
            .selectFrom('asset')
            .where('asset.ownerId', '=', ownerId)
            .where('asset.visibility', '=', AssetVisibility.Timeline)
            .where('asset.deletedAt', 'is', null)
            .where((eb) => eb.exists((qb) => qb
            .selectFrom('asset_face')
            .whereRef('asset_face.assetId', '=', 'asset.id')
            .where('asset_face.personGroupId', '=', personGroupId)
            .where('asset_face.deletedAt', 'is', null)
            .where('asset_face.isVisible', 'is', true)))
            .where((eb) => eb.exists((qb) => qb
            .selectFrom('asset_file')
            .whereRef('asset_file.assetId', '=', 'asset.id')
            .where('asset_file.type', '=', AssetFileType.Preview)));
    }
    async getPersonBirthdayYears(ownerId, personGroupId, birthDate, until) {
        const rows = await this.personAssets(ownerId, personGroupId)
            .where(sql `date_part('month', (asset."localDateTime" at time zone 'UTC')::date)::int`, '=', birthDate.month)
            .where(sql `date_part('day', (asset."localDateTime" at time zone 'UTC')::date)::int`, '=', birthDate.day)
            .where((eb) => eb(sql `(asset."localDateTime" at time zone 'UTC')::date`, '>=', asMakeDate(eb, birthDate)))
            .where((eb) => eb(sql `(asset."localDateTime" at time zone 'UTC')::date`, '<', asMakeDate(eb, until)))
            .select(sql `date_part('year', (asset."localDateTime" at time zone 'UTC')::date)::int`.as('year'))
            .distinct()
            .orderBy(sql `year`, 'desc')
            .execute();
        return rows.map(({ year }) => year);
    }
    getPersonAssetsByDate(ownerId, personGroupId, date, limit) {
        return this.personAssets(ownerId, personGroupId)
            .select(['asset.id'])
            .where((eb) => eb(sql `(asset."localDateTime" at time zone 'UTC')::date`, '=', asMakeDate(eb, date)))
            .orderBy('asset.localDateTime', 'desc')
            .limit(limit)
            .execute();
    }
    get(id) {
        return this.getByIdBuilder(id).executeTakeFirst();
    }
    async create(memory, assetIds) {
        const id = await this.db.transaction().execute(async (tx) => {
            const { id } = await tx.insertInto('memory').values(memory).returning('id').executeTakeFirstOrThrow();
            if (assetIds.size > 0) {
                const values = [...assetIds].map((assetId) => ({ memoriesId: id, assetId }));
                await tx.insertInto('memory_asset').values(values).execute();
            }
            return id;
        });
        return this.getByIdBuilder(id).executeTakeFirstOrThrow();
    }
    async update(id, memory) {
        await this.db.updateTable('memory').set(memory).where('id', '=', id).execute();
        return this.getByIdBuilder(id).executeTakeFirstOrThrow();
    }
    async delete(id) {
        await this.db.deleteFrom('memory').where('id', '=', id).execute();
    }
    async getAssetIds(id, assetIds) {
        if (assetIds.length === 0) {
            return new Set();
        }
        const results = await this.db
            .selectFrom('memory_asset')
            .select(['assetId'])
            .where('memoriesId', '=', id)
            .where('assetId', 'in', assetIds)
            .execute();
        return new Set(results.map(({ assetId }) => assetId));
    }
    async addAssetIds(id, assetIds) {
        if (assetIds.length === 0) {
            return;
        }
        await this.db
            .insertInto('memory_asset')
            .values(assetIds.map((assetId) => ({ memoriesId: id, assetId })))
            .execute();
    }
    async removeAssetIds(id, assetIds) {
        if (assetIds.length === 0) {
            return;
        }
        await this.db.deleteFrom('memory_asset').where('memoriesId', '=', id).where('assetId', 'in', assetIds).execute();
    }
    getByIdBuilder(id) {
        return this.db
            .selectFrom('memory')
            .selectAll('memory')
            .select((eb) => jsonArrayFrom(eb
            .selectFrom('asset')
            .selectAll('asset')
            .innerJoin('memory_asset', 'asset.id', 'memory_asset.assetId')
            .whereRef('memory_asset.memoriesId', '=', 'memory.id')
            .orderBy('asset.fileCreatedAt', 'asc')
            .where('asset.visibility', '=', sql.lit(AssetVisibility.Timeline))
            .where('asset.deletedAt', 'is', null)).as('assets'))
            .where('id', '=', id)
            .where('deletedAt', 'is', null);
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID, {}] }, { name: 'date filter', params: [DummyValue.UUID, { for: DummyValue.DATE }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, MemorySearchDto]),
    __metadata("design:returntype", void 0)
], MemoryRepository.prototype, "statistics", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, {}] }, { name: 'date filter', params: [DummyValue.UUID, { for: DummyValue.DATE }] }, { name: 'upcoming filter', params: [DummyValue.UUID, { isUpcoming: true }] }, { name: 'not upcoming filter', params: [DummyValue.UUID, { isUpcoming: false }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, MemorySearchDto]),
    __metadata("design:returntype", void 0)
], MemoryRepository.prototype, "search", null);
__decorate([
    GenerateSql({
        params: [DummyValue.UUID, DummyValue.UUID, { year: 2000, month: 1, day: 1 }, { year: 2025, month: 1, day: 1 }],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], MemoryRepository.prototype, "getPersonBirthdayYears", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID, { year: 2000, month: 1, day: 1 }, 5] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Number]),
    __metadata("design:returntype", void 0)
], MemoryRepository.prototype, "getPersonAssetsByDate", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MemoryRepository.prototype, "get", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { ownerId: DummyValue.UUID, isSaved: true }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], MemoryRepository.prototype, "update", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MemoryRepository.prototype, "delete", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    ChunkedSet({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], MemoryRepository.prototype, "getAssetIds", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], MemoryRepository.prototype, "addAssetIds", null);
__decorate([
    Chunked({ paramIndex: 1 }),
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], MemoryRepository.prototype, "removeAssetIds", null);
MemoryRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], MemoryRepository);
export { MemoryRepository };
//# sourceMappingURL=memory.repository.js.map
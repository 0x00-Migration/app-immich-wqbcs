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
var TagRepository_1;
import { Injectable } from '@nestjs/common';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { Chunked, ChunkedSet, DummyValue, GenerateSql } from "../decorators.js";
import { LoggingRepository } from "./logging.repository.js";
let TagRepository = TagRepository_1 = class TagRepository {
    db;
    logger;
    constructor(db, logger) {
        this.db = db;
        this.logger = logger;
        this.logger.setContext(TagRepository_1.name);
    }
    get(id) {
        return this.db.selectFrom('tag').select(columns.tag).where('id', '=', id).executeTakeFirst();
    }
    getByValue(userId, value) {
        return this.db
            .selectFrom('tag')
            .select(columns.tag)
            .where('userId', '=', userId)
            .where('value', '=', value)
            .executeTakeFirst();
    }
    async getAssetIdsByTagId(tagId) {
        const rows = await this.db
            .selectFrom('tag_closure')
            .innerJoin('tag_asset', 'tag_asset.tagId', 'tag_closure.id_descendant')
            .select('tag_asset.assetId')
            .distinct()
            .where('tag_closure.id_ancestor', '=', tagId)
            .execute();
        return rows.map(({ assetId }) => assetId);
    }
    async upsertValue({ userId, value, parentId: _parentId }) {
        const parentId = _parentId ?? null;
        return this.insertTagWithClosures((db) => db
            .insertInto('tag')
            .values({ userId, value, parentId })
            .onConflict((oc) => oc.columns(['userId', 'value']).doUpdateSet({ parentId }))
            .returningAll());
    }
    getAll(userId) {
        return this.db.selectFrom('tag').select(columns.tag).where('userId', '=', userId).orderBy('value').execute();
    }
    create(tag) {
        return this.insertTagWithClosures((db) => db.insertInto('tag').values(tag).returningAll());
    }
    async update(id, dto) {
        return this.db.transaction().execute(async (tx) => {
            const previousTag = dto.value === undefined
                ? undefined
                : await tx.selectFrom('tag').select('value').where('id', '=', id).executeTakeFirst();
            const updated = await tx
                .updateTable('tag')
                .set(dto)
                .where('id', '=', id)
                .returningAll()
                .executeTakeFirstOrThrow();
            if (previousTag && dto.value !== previousTag.value) {
                await tx
                    .withRecursive('descendants(id, value)', (qb) => {
                    const directChildren = qb
                        .selectFrom('tag as child')
                        .select((eb) => [
                        'child.id as id',
                        eb
                            .fn('concat', [
                            eb.cast(eb.val(updated.value), 'text'),
                            eb.cast(eb.val('/'), 'text'),
                            eb.fn('regexp_replace', ['child.value', eb.val('^.*/'), eb.val('')]),
                        ])
                            .as('value'),
                    ])
                        .where('child.parentId', '=', id);
                    const nestedChildren = qb
                        .selectFrom('tag as child')
                        .innerJoin('descendants as parent', 'parent.id', 'child.parentId')
                        .select((eb) => [
                        'child.id as id',
                        eb
                            .fn('concat', [
                            'parent.value',
                            eb.cast(eb.val('/'), 'text'),
                            eb.fn('regexp_replace', ['child.value', eb.val('^.*/'), eb.val('')]),
                        ])
                            .as('value'),
                    ]);
                    return directChildren.unionAll(nestedChildren);
                })
                    .updateTable('tag')
                    .from('descendants')
                    .set((eb) => ({
                    value: eb.ref('descendants.value'),
                }))
                    .whereRef('tag.id', '=', 'descendants.id')
                    .execute();
            }
            return updated;
        });
    }
    async delete(id) {
        await this.db.deleteFrom('tag').where('id', '=', id).execute();
    }
    async getAssetIds(tagId, assetIds) {
        if (assetIds.length === 0) {
            return new Set();
        }
        const results = await this.db
            .selectFrom('tag_asset')
            .select(['assetId as assetId'])
            .where('tagId', '=', tagId)
            .where('assetId', 'in', assetIds)
            .execute();
        return new Set(results.map(({ assetId }) => assetId));
    }
    async addAssetIds(tagId, assetIds) {
        if (assetIds.length === 0) {
            return;
        }
        await this.db
            .insertInto('tag_asset')
            .values(assetIds.map((assetId) => ({ tagId, assetId })))
            .execute();
    }
    async removeAssetIds(tagId, assetIds) {
        if (assetIds.length === 0) {
            return;
        }
        await this.db.deleteFrom('tag_asset').where('tagId', '=', tagId).where('assetId', 'in', assetIds).execute();
    }
    upsertAssetIds(items) {
        if (items.length === 0) {
            return Promise.resolve([]);
        }
        return this.db
            .insertInto('tag_asset')
            .values(items)
            .onConflict((oc) => oc.doNothing())
            .returningAll()
            .execute();
    }
    replaceAssetTags(assetId, tagIds) {
        return this.db.transaction().execute(async (tx) => {
            await tx.deleteFrom('tag_asset').where('assetId', '=', assetId).execute();
            if (tagIds.length === 0) {
                return;
            }
            return tx
                .insertInto('tag_asset')
                .values(tagIds.map((tagId) => ({ tagId, assetId })))
                .onConflict((oc) => oc.doNothing())
                .returningAll()
                .execute();
        });
    }
    async deleteEmptyTags() {
        const result = await this.db
            .deleteFrom('tag')
            .where(({ not, exists, selectFrom }) => not(exists(selectFrom('tag_closure')
            .whereRef('tag.id', '=', 'tag_closure.id_ancestor')
            .innerJoin('tag_asset', 'tag_closure.id_descendant', 'tag_asset.tagId'))))
            .executeTakeFirst();
        const deletedRows = Number(result.numDeletedRows);
        if (deletedRows > 0) {
            this.logger.log(`Deleted ${deletedRows} empty tags`);
        }
    }
    insertTagWithClosures(insertTag) {
        return this.db
            .with('created_tag', insertTag)
            .with('created_tag_closures', (db) => db
            .insertInto('tag_closure')
            .columns(['id_ancestor', 'id_descendant'])
            .expression((eb) => eb
            .selectFrom('created_tag')
            .select(['created_tag.id as id_ancestor', 'created_tag.id as id_descendant'])
            .unionAll(eb
            .selectFrom('created_tag')
            .innerJoin('tag_closure', 'tag_closure.id_descendant', 'created_tag.parentId')
            .select(['tag_closure.id_ancestor', 'created_tag.id as id_descendant'])))
            .onConflict((oc) => oc.doNothing()))
            .selectFrom('created_tag')
            .selectAll()
            .executeTakeFirstOrThrow();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TagRepository.prototype, "get", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TagRepository.prototype, "getByValue", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TagRepository.prototype, "getAssetIdsByTagId", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, value: DummyValue.STRING, parentId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TagRepository.prototype, "upsertValue", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TagRepository.prototype, "getAll", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, color: DummyValue.STRING, value: DummyValue.STRING }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TagRepository.prototype, "create", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { value: DummyValue.STRING, color: DummyValue.STRING }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TagRepository.prototype, "update", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TagRepository.prototype, "delete", null);
__decorate([
    ChunkedSet({ paramIndex: 1 }),
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], TagRepository.prototype, "getAssetIds", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    Chunked({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], TagRepository.prototype, "addAssetIds", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    Chunked({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], TagRepository.prototype, "removeAssetIds", null);
__decorate([
    GenerateSql({ params: [[{ assetId: DummyValue.UUID, tagIds: DummyValue.UUID }]] }),
    Chunked(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", void 0)
], TagRepository.prototype, "upsertAssetIds", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [DummyValue.UUID]] }),
    Chunked({ paramIndex: 1 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", void 0)
], TagRepository.prototype, "replaceAssetTags", null);
TagRepository = TagRepository_1 = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function, LoggingRepository])
], TagRepository);
export { TagRepository };
//# sourceMappingURL=tag.repository.js.map
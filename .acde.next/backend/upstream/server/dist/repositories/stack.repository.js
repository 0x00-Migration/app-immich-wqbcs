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
import { jsonArrayFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { asUuid, withDefaultVisibility } from "../utils/database.js";
const withAssets = (eb, withTags = false) => {
    return jsonArrayFrom(eb
        .selectFrom('asset')
        .selectAll('asset')
        .innerJoinLateral((eb) => eb
        .selectFrom('asset_exif')
        .select(columns.exif)
        .whereRef('asset_exif.assetId', '=', 'asset.id')
        .as('exifInfo'), (join) => join.onTrue())
        .$if(withTags, (eb) => eb.select((eb) => jsonArrayFrom(eb
        .selectFrom('tag')
        .select(columns.tag)
        .innerJoin('tag_asset', 'tag.id', 'tag_asset.tagId')
        .whereRef('tag_asset.assetId', '=', 'asset.id')).as('tags')))
        .select((eb) => eb.fn.toJson('exifInfo').as('exifInfo'))
        .where('asset.deletedAt', 'is', null)
        .whereRef('asset.stackId', '=', 'stack.id')
        .$call(withDefaultVisibility)
        .orderBy('asset.fileCreatedAt', 'asc')).as('assets');
};
let StackRepository = class StackRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    search(query) {
        return this.db
            .selectFrom('stack')
            .selectAll('stack')
            .select(withAssets)
            .where('stack.ownerId', '=', query.ownerId)
            .$if(!!query.primaryAssetId, (eb) => eb.where('stack.primaryAssetId', '=', query.primaryAssetId))
            .execute();
    }
    async create(entity, assetIds) {
        return this.db.transaction().execute(async (tx) => {
            const stacks = await tx
                .selectFrom('stack')
                .where('stack.ownerId', '=', entity.ownerId)
                .where('stack.primaryAssetId', 'in', assetIds)
                .select('stack.id')
                .select((eb) => jsonArrayFrom(eb
                .selectFrom('asset')
                .select('asset.id')
                .whereRef('asset.stackId', '=', 'stack.id')
                .where('asset.deletedAt', 'is', null)).as('assets'))
                .execute();
            const uniqueIds = new Set(assetIds);
            for (const stack of stacks) {
                if (stack.assets && stack.assets.length > 0) {
                    for (const asset of stack.assets) {
                        uniqueIds.add(asset.id);
                    }
                }
            }
            if (stacks.length > 0) {
                await tx
                    .deleteFrom('stack')
                    .where('id', 'in', stacks.map((stack) => stack.id))
                    .execute();
            }
            const newRecord = await tx
                .insertInto('stack')
                .values({ ...entity, primaryAssetId: assetIds[0] })
                .returning('id')
                .executeTakeFirstOrThrow();
            await tx
                .updateTable('asset')
                .set({
                stackId: newRecord.id,
                updatedAt: new Date(),
            })
                .where('id', 'in', [...uniqueIds])
                .execute();
            return tx
                .selectFrom('stack')
                .selectAll('stack')
                .select(withAssets)
                .where('id', '=', newRecord.id)
                .executeTakeFirstOrThrow();
        });
    }
    async delete(id) {
        await this.db.deleteFrom('stack').where('id', '=', asUuid(id)).execute();
    }
    async deleteAll(ids) {
        await this.db.deleteFrom('stack').where('id', 'in', ids).execute();
    }
    update(id, entity) {
        return this.db
            .updateTable('stack')
            .set(entity)
            .where('id', '=', asUuid(id))
            .returningAll('stack')
            .returning((eb) => withAssets(eb, true))
            .executeTakeFirstOrThrow();
    }
    getById(id) {
        return this.db
            .selectFrom('stack')
            .selectAll()
            .select((eb) => withAssets(eb, true))
            .where('id', '=', asUuid(id))
            .executeTakeFirst();
    }
    getForAssetRemoval(assetId) {
        return this.db
            .selectFrom('asset')
            .leftJoin('stack', 'stack.id', 'asset.stackId')
            .select(['stackId as id', 'stack.primaryAssetId'])
            .where('asset.id', '=', assetId)
            .executeTakeFirst();
    }
    merge({ sourceId, targetId }) {
        return this.db.updateTable('asset').set({ stackId: targetId }).where('asset.stackId', '=', sourceId).execute();
    }
};
__decorate([
    GenerateSql({ params: [{ ownerId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StackRepository.prototype, "search", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], StackRepository.prototype, "delete", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], StackRepository.prototype, "getById", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], StackRepository.prototype, "getForAssetRemoval", null);
__decorate([
    GenerateSql({ params: [{ sourceId: DummyValue.UUID, targetId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StackRepository.prototype, "merge", null);
StackRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], StackRepository);
export { StackRepository };
//# sourceMappingURL=stack.repository.js.map
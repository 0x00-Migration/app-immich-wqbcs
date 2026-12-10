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
import { DummyValue, GenerateSql } from "../decorators.js";
import { AssetType, AssetVisibility } from "../enum.js";
export var AssetSyncResult;
(function (AssetSyncResult) {
    AssetSyncResult[AssetSyncResult["DO_NOTHING"] = 0] = "DO_NOTHING";
    AssetSyncResult[AssetSyncResult["UPDATE"] = 1] = "UPDATE";
    AssetSyncResult[AssetSyncResult["OFFLINE"] = 2] = "OFFLINE";
    AssetSyncResult[AssetSyncResult["CHECK_OFFLINE"] = 3] = "CHECK_OFFLINE";
})(AssetSyncResult || (AssetSyncResult = {}));
let LibraryRepository = class LibraryRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    get(id, withDeleted = false) {
        return this.db
            .selectFrom('library')
            .selectAll('library')
            .where('library.id', '=', id)
            .$if(!withDeleted, (qb) => qb.where('library.deletedAt', 'is', null))
            .executeTakeFirst();
    }
    getAll(withDeleted = false) {
        return this.db
            .selectFrom('library')
            .selectAll('library')
            .orderBy('createdAt', 'asc')
            .$if(!withDeleted, (qb) => qb.where('library.deletedAt', 'is', null))
            .execute();
    }
    getAllDeleted() {
        return this.db
            .selectFrom('library')
            .selectAll('library')
            .where('library.deletedAt', 'is not', null)
            .orderBy('createdAt', 'asc')
            .execute();
    }
    create(library) {
        return this.db.insertInto('library').values(library).returningAll().executeTakeFirstOrThrow();
    }
    async delete(id) {
        await this.db.deleteFrom('library').where('library.id', '=', id).execute();
    }
    async softDelete(id) {
        await this.db.updateTable('library').set({ deletedAt: new Date() }).where('library.id', '=', id).execute();
    }
    update(id, library) {
        return this.db
            .updateTable('library')
            .set(library)
            .where('library.id', '=', id)
            .returningAll()
            .executeTakeFirstOrThrow();
    }
    async getStatistics(id) {
        const stats = await this.db
            .selectFrom('library')
            .innerJoin('asset', 'asset.libraryId', 'library.id')
            .leftJoin('asset_exif', 'asset_exif.assetId', 'asset.id')
            .select((eb) => eb.fn
            .countAll()
            .filterWhere((eb) => eb.and([eb('asset.type', '=', AssetType.Image), eb('asset.visibility', '!=', AssetVisibility.Hidden)]))
            .as('photos'))
            .select((eb) => eb.fn
            .countAll()
            .filterWhere((eb) => eb.and([eb('asset.type', '=', AssetType.Video), eb('asset.visibility', '!=', AssetVisibility.Hidden)]))
            .as('videos'))
            .select((eb) => eb.fn.coalesce((eb) => eb.fn.sum('asset_exif.fileSizeInByte'), eb.val(0)).as('usage'))
            .where('asset.deletedAt', 'is', null)
            .groupBy('library.id')
            .where('library.id', '=', id)
            .executeTakeFirst();
        if (!stats) {
            const zero = sql `0::int`;
            return this.db
                .selectFrom('library')
                .select(zero.as('photos'))
                .select(zero.as('videos'))
                .select(zero.as('usage'))
                .select(zero.as('total'))
                .where('library.id', '=', id)
                .executeTakeFirst();
        }
        return {
            photos: stats.photos,
            videos: stats.videos,
            usage: stats.usage,
            total: stats.photos + stats.videos,
        };
    }
    streamAssetIds(libraryId) {
        return this.db.selectFrom('asset').select(['id']).where('libraryId', '=', libraryId).stream();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], LibraryRepository.prototype, "get", null);
__decorate([
    GenerateSql({ params: [] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LibraryRepository.prototype, "getAll", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LibraryRepository.prototype, "getAllDeleted", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LibraryRepository.prototype, "getStatistics", null);
LibraryRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], LibraryRepository);
export { LibraryRepository };
//# sourceMappingURL=library.repository.js.map
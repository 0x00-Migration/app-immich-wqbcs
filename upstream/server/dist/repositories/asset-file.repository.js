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
import { InjectKysely } from 'nestjs-kysely';
let AssetFileRepository = class AssetFileRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    get(id) {
        return this.db.selectFrom('asset_file').where('id', '=', id).selectAll().executeTakeFirst();
    }
    search(dto) {
        return this.db
            .selectFrom('asset_file')
            .where('assetId', '=', dto.assetId)
            .$if(dto.type !== undefined, (qb) => qb.where('type', '=', dto.type))
            .$if(dto.isEdited !== undefined, (qb) => qb.where('isEdited', '=', dto.isEdited))
            .$if(dto.isProgressive !== undefined, (qb) => qb.where('isProgressive', '=', dto.isProgressive))
            .$if(dto.isTransparent !== undefined, (qb) => qb.where('isTransparent', '=', dto.isTransparent))
            .selectAll()
            .execute();
    }
    async delete(id) {
        const { numDeletedRows } = await this.db.deleteFrom('asset_file').where('id', '=', id).executeTakeFirst();
        return Number(numDeletedRows) === 1;
    }
};
AssetFileRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], AssetFileRepository);
export { AssetFileRepository };
//# sourceMappingURL=asset-file.repository.js.map
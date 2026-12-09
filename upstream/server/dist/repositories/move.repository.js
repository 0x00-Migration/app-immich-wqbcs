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
import { AssetPathType } from "../enum.js";
let MoveRepository = class MoveRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    create(entity) {
        return this.db.insertInto('move_history').values(entity).returningAll().executeTakeFirstOrThrow();
    }
    getByEntity(entityId, pathType) {
        return this.db
            .selectFrom('move_history')
            .selectAll()
            .where('entityId', '=', entityId)
            .where('pathType', '=', pathType)
            .executeTakeFirst();
    }
    update(id, entity) {
        return this.db
            .updateTable('move_history')
            .set(entity)
            .where('id', '=', id)
            .returningAll()
            .executeTakeFirstOrThrow();
    }
    delete(id) {
        return this.db.deleteFrom('move_history').where('id', '=', id).returningAll().executeTakeFirstOrThrow();
    }
    async cleanMoveHistory() {
        await this.db
            .deleteFrom('move_history')
            .where((eb) => eb('move_history.entityId', 'not in', eb.selectFrom('asset').select('id').whereRef('asset.id', '=', 'move_history.entityId')))
            .where('move_history.pathType', '=', sql.lit(AssetPathType.Original))
            .execute();
    }
    async cleanMoveHistorySingle(assetId) {
        await this.db
            .deleteFrom('move_history')
            .where('move_history.pathType', '=', sql.lit(AssetPathType.Original))
            .where('entityId', '=', assetId)
            .execute();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], MoveRepository.prototype, "getByEntity", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MoveRepository.prototype, "delete", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MoveRepository.prototype, "cleanMoveHistorySingle", null);
MoveRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], MoveRepository);
export { MoveRepository };
//# sourceMappingURL=move.repository.js.map
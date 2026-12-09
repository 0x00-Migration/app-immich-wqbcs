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
import { InjectKysely } from 'nestjs-kysely';
import { DummyValue, GenerateSql } from "../decorators.js";
import { AssetStatus } from "../enum.js";
let TrashRepository = class TrashRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    getDeletedIds() {
        return this.db.selectFrom('asset').select(['id']).where('status', '=', AssetStatus.Deleted).stream();
    }
    async restore(userId) {
        const { numUpdatedRows } = await this.db
            .updateTable('asset')
            .where('ownerId', '=', userId)
            .where('status', '=', AssetStatus.Trashed)
            .set({ status: AssetStatus.Active, deletedAt: null })
            .executeTakeFirst();
        return Number(numUpdatedRows);
    }
    async empty(userId) {
        const { numUpdatedRows } = await this.db
            .updateTable('asset')
            .where('ownerId', '=', userId)
            .where('status', '=', AssetStatus.Trashed)
            .set({ status: AssetStatus.Deleted })
            .executeTakeFirst();
        return Number(numUpdatedRows);
    }
    async restoreAll(ids) {
        if (ids.length === 0) {
            return 0;
        }
        const { numUpdatedRows } = await this.db
            .updateTable('asset')
            .where('status', '=', AssetStatus.Trashed)
            .where('id', 'in', ids)
            .set({ status: AssetStatus.Active, deletedAt: null })
            .executeTakeFirst();
        return Number(numUpdatedRows);
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TrashRepository.prototype, "restore", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TrashRepository.prototype, "empty", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], TrashRepository.prototype, "restoreAll", null);
TrashRepository = __decorate([
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], TrashRepository);
export { TrashRepository };
//# sourceMappingURL=trash.repository.js.map
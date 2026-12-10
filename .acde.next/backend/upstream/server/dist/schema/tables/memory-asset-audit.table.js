var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, Table } from '@immich/sql-tools';
import { PrimaryGeneratedUuidV7Column } from "../../decorators.js";
import { MemoryTable } from "./memory.table.js";
let MemoryAssetAuditTable = class MemoryAssetAuditTable {
    id;
    memoryId;
    assetId;
    deletedAt;
};
__decorate([
    PrimaryGeneratedUuidV7Column(),
    __metadata("design:type", Object)
], MemoryAssetAuditTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => MemoryTable, { type: 'uuid', onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], MemoryAssetAuditTable.prototype, "memoryId", void 0);
__decorate([
    Column({ type: 'uuid', index: true }),
    __metadata("design:type", String)
], MemoryAssetAuditTable.prototype, "assetId", void 0);
__decorate([
    CreateDateColumn({ default: () => 'clock_timestamp()', index: true }),
    __metadata("design:type", Object)
], MemoryAssetAuditTable.prototype, "deletedAt", void 0);
MemoryAssetAuditTable = __decorate([
    Table('memory_asset_audit')
], MemoryAssetAuditTable);
export { MemoryAssetAuditTable };
//# sourceMappingURL=memory-asset-audit.table.js.map
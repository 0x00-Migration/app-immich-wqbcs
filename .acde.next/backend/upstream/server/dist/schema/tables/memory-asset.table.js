var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, CreateDateColumn, ForeignKeyColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { memory_asset_delete_audit } from "../functions.js";
import { AssetTable } from "./asset.table.js";
import { MemoryTable } from "./memory.table.js";
let MemoryAssetTable = class MemoryAssetTable {
    memoriesId;
    assetId;
    createdAt;
    updatedAt;
    updateId;
};
__decorate([
    ForeignKeyColumn(() => MemoryTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], MemoryAssetTable.prototype, "memoriesId", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], MemoryAssetTable.prototype, "assetId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], MemoryAssetTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], MemoryAssetTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], MemoryAssetTable.prototype, "updateId", void 0);
MemoryAssetTable = __decorate([
    Table('memory_asset'),
    UpdatedAtTrigger('memory_asset_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: memory_asset_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() <= 1',
    })
], MemoryAssetTable);
export { MemoryAssetTable };
//# sourceMappingURL=memory-asset.table.js.map
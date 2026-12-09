var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, AfterInsertTrigger, Column, ForeignKeyColumn, PrimaryGeneratedColumn, Table, Unique, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { AssetEditAction } from "../../dtos/editing.dto.js";
import { asset_edit_audit, asset_edit_delete, asset_edit_insert } from "../functions.js";
import { AssetTable } from "./asset.table.js";
let AssetEditTable = class AssetEditTable {
    id;
    assetId;
    action;
    parameters;
    sequence;
    updatedAt;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], AssetEditTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], AssetEditTable.prototype, "assetId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AssetEditTable.prototype, "action", void 0);
__decorate([
    Column({ type: 'jsonb' }),
    __metadata("design:type", Object)
], AssetEditTable.prototype, "parameters", void 0);
__decorate([
    Column({ type: 'integer' }),
    __metadata("design:type", Number)
], AssetEditTable.prototype, "sequence", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], AssetEditTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AssetEditTable.prototype, "updateId", void 0);
AssetEditTable = __decorate([
    Table('asset_edit'),
    UpdatedAtTrigger('asset_edit_updatedAt'),
    AfterInsertTrigger({ scope: 'statement', function: asset_edit_insert, referencingNewTableAs: 'inserted_edit' }),
    AfterDeleteTrigger({
        scope: 'statement',
        function: asset_edit_delete,
        referencingOldTableAs: 'deleted_edit',
        when: 'pg_trigger_depth() = 0',
    }),
    AfterDeleteTrigger({
        scope: 'statement',
        function: asset_edit_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    }),
    Unique({ columns: ['assetId', 'sequence'] })
], AssetEditTable);
export { AssetEditTable };
//# sourceMappingURL=asset-edit.table.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, Column, ForeignKeyColumn, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { asset_ocr_delete_audit } from "../functions.js";
import { AssetTable } from "./asset.table.js";
let AssetOcrTable = class AssetOcrTable {
    id;
    assetId;
    x1;
    y1;
    x2;
    y2;
    x3;
    y3;
    x4;
    y4;
    boxScore;
    textScore;
    text;
    isVisible;
    updatedAt;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], AssetOcrTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], AssetOcrTable.prototype, "assetId", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "x1", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "y1", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "x2", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "y2", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "x3", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "y3", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "x4", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "y4", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "boxScore", void 0);
__decorate([
    Column({ type: 'real' }),
    __metadata("design:type", Number)
], AssetOcrTable.prototype, "textScore", void 0);
__decorate([
    Column({ type: 'text' }),
    __metadata("design:type", String)
], AssetOcrTable.prototype, "text", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], AssetOcrTable.prototype, "isVisible", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], AssetOcrTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AssetOcrTable.prototype, "updateId", void 0);
AssetOcrTable = __decorate([
    Table('asset_ocr'),
    UpdatedAtTrigger('asset_ocr_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: asset_ocr_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    })
], AssetOcrTable);
export { AssetOcrTable };
//# sourceMappingURL=asset-ocr.table.js.map
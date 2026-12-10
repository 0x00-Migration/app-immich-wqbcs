var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, ForeignKeyColumn, Index, Table } from '@immich/sql-tools';
import { AssetTable } from "./asset.table.js";
let OcrSearchTable = class OcrSearchTable {
    assetId;
    text;
};
__decorate([
    ForeignKeyColumn(() => AssetTable, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        primary: true,
    }),
    __metadata("design:type", String)
], OcrSearchTable.prototype, "assetId", void 0);
__decorate([
    Column({ type: 'text' }),
    __metadata("design:type", String)
], OcrSearchTable.prototype, "text", void 0);
OcrSearchTable = __decorate([
    Table('ocr_search'),
    Index({
        name: 'idx_ocr_search_text',
        using: 'gin',
        expression: 'f_unaccent("text") gin_trgm_ops',
    })
], OcrSearchTable);
export { OcrSearchTable };
//# sourceMappingURL=ocr-search.table.js.map
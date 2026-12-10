var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForeignKeyColumn, Index, Table } from '@immich/sql-tools';
import { AssetTable } from "./asset.table.js";
import { TagTable } from "./tag.table.js";
let TagAssetTable = class TagAssetTable {
    assetId;
    tagId;
};
__decorate([
    ForeignKeyColumn(() => AssetTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', primary: true, index: true }),
    __metadata("design:type", String)
], TagAssetTable.prototype, "assetId", void 0);
__decorate([
    ForeignKeyColumn(() => TagTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', primary: true, index: true }),
    __metadata("design:type", String)
], TagAssetTable.prototype, "tagId", void 0);
TagAssetTable = __decorate([
    Index({ columns: ['assetId', 'tagId'] }),
    Table('tag_asset')
], TagAssetTable);
export { TagAssetTable };
//# sourceMappingURL=tag-asset.table.js.map
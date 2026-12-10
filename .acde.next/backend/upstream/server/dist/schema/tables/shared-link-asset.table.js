var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForeignKeyColumn, Table } from '@immich/sql-tools';
import { AssetTable } from "./asset.table.js";
import { SharedLinkTable } from "./shared-link.table.js";
let SharedLinkAssetTable = class SharedLinkAssetTable {
    assetId;
    sharedLinkId;
};
__decorate([
    ForeignKeyColumn(() => AssetTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], SharedLinkAssetTable.prototype, "assetId", void 0);
__decorate([
    ForeignKeyColumn(() => SharedLinkTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], SharedLinkAssetTable.prototype, "sharedLinkId", void 0);
SharedLinkAssetTable = __decorate([
    Table('shared_link_asset')
], SharedLinkAssetTable);
export { SharedLinkAssetTable };
//# sourceMappingURL=shared-link-asset.table.js.map
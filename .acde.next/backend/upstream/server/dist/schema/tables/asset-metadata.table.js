var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, Column, ForeignKeyColumn, PrimaryColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { asset_metadata_audit } from "../functions.js";
import { AssetTable } from "./asset.table.js";
let AssetMetadataTable = class AssetMetadataTable {
    assetId;
    key;
    value;
    updateId;
    updatedAt;
};
__decorate([
    ForeignKeyColumn(() => AssetTable, {
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        primary: true,
        index: false,
    }),
    __metadata("design:type", String)
], AssetMetadataTable.prototype, "assetId", void 0);
__decorate([
    PrimaryColumn({ type: 'character varying' }),
    __metadata("design:type", String)
], AssetMetadataTable.prototype, "key", void 0);
__decorate([
    Column({ type: 'jsonb' }),
    __metadata("design:type", Object)
], AssetMetadataTable.prototype, "value", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AssetMetadataTable.prototype, "updateId", void 0);
__decorate([
    UpdateDateColumn({ index: true }),
    __metadata("design:type", Object)
], AssetMetadataTable.prototype, "updatedAt", void 0);
AssetMetadataTable = __decorate([
    UpdatedAtTrigger('asset_metadata_updated_at'),
    Table('asset_metadata'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: asset_metadata_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    })
], AssetMetadataTable);
export { AssetMetadataTable };
//# sourceMappingURL=asset-metadata.table.js.map
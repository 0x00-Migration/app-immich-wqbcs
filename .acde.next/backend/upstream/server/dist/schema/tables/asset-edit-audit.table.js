var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Table } from '@immich/sql-tools';
import { PrimaryGeneratedUuidV7Column } from "../../decorators.js";
let AssetEditAuditTable = class AssetEditAuditTable {
    id;
    editId;
    assetId;
    deletedAt;
};
__decorate([
    PrimaryGeneratedUuidV7Column(),
    __metadata("design:type", Object)
], AssetEditAuditTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], AssetEditAuditTable.prototype, "editId", void 0);
__decorate([
    Column({ type: 'uuid', index: true }),
    __metadata("design:type", String)
], AssetEditAuditTable.prototype, "assetId", void 0);
__decorate([
    CreateDateColumn({ default: () => 'clock_timestamp()', index: true }),
    __metadata("design:type", Object)
], AssetEditAuditTable.prototype, "deletedAt", void 0);
AssetEditAuditTable = __decorate([
    Table('asset_edit_audit')
], AssetEditAuditTable);
export { AssetEditAuditTable };
//# sourceMappingURL=asset-edit-audit.table.js.map
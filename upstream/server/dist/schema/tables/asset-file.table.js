var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, Unique, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { AssetFileType } from "../../enum.js";
import { AssetTable } from "./asset.table.js";
let AssetFileTable = class AssetFileTable {
    id;
    assetId;
    createdAt;
    updatedAt;
    type;
    path;
    updateId;
    isEdited;
    isProgressive;
    isTransparent;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], AssetFileTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], AssetFileTable.prototype, "assetId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], AssetFileTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], AssetFileTable.prototype, "updatedAt", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AssetFileTable.prototype, "type", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AssetFileTable.prototype, "path", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AssetFileTable.prototype, "updateId", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], AssetFileTable.prototype, "isEdited", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], AssetFileTable.prototype, "isProgressive", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], AssetFileTable.prototype, "isTransparent", void 0);
AssetFileTable = __decorate([
    Table('asset_file'),
    Unique({ columns: ['assetId', 'type', 'isEdited'] }),
    UpdatedAtTrigger('asset_file_updatedAt')
], AssetFileTable);
export { AssetFileTable };
//# sourceMappingURL=asset-file.table.js.map
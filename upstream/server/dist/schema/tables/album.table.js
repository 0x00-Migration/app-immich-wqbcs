var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, DeleteDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { AssetOrder } from "../../enum.js";
import { AssetTable } from "./asset.table.js";
let AlbumTable = class AlbumTable {
    id;
    albumName;
    createdAt;
    albumThumbnailAssetId;
    updatedAt;
    description;
    deletedAt;
    isActivityEnabled;
    order;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], AlbumTable.prototype, "id", void 0);
__decorate([
    Column({ default: 'Untitled Album' }),
    __metadata("design:type", Object)
], AlbumTable.prototype, "albumName", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], AlbumTable.prototype, "createdAt", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, {
        nullable: true,
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
        comment: 'Asset ID to be used as thumbnail',
    }),
    __metadata("design:type", Object)
], AlbumTable.prototype, "albumThumbnailAssetId", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], AlbumTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AlbumTable.prototype, "description", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Object)
], AlbumTable.prototype, "deletedAt", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], AlbumTable.prototype, "isActivityEnabled", void 0);
__decorate([
    Column({ default: AssetOrder.Desc }),
    __metadata("design:type", Object)
], AlbumTable.prototype, "order", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AlbumTable.prototype, "updateId", void 0);
AlbumTable = __decorate([
    Table({ name: 'album' }),
    UpdatedAtTrigger('album_updatedAt')
], AlbumTable);
export { AlbumTable };
//# sourceMappingURL=album.table.js.map
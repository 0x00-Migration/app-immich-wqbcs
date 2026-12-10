var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Check, Column, CreateDateColumn, ForeignKeyColumn, ForeignKeyConstraint, Index, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { AlbumAssetTable } from "./album-asset.table.js";
import { AlbumTable } from "./album.table.js";
import { AssetTable } from "./asset.table.js";
import { UserTable } from "./user.table.js";
let ActivityTable = class ActivityTable {
    id;
    createdAt;
    updatedAt;
    albumId;
    userId;
    assetId;
    comment;
    isLiked;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], ActivityTable.prototype, "id", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], ActivityTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], ActivityTable.prototype, "updatedAt", void 0);
__decorate([
    ForeignKeyColumn(() => AlbumTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], ActivityTable.prototype, "albumId", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], ActivityTable.prototype, "userId", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: true }),
    __metadata("design:type", Object)
], ActivityTable.prototype, "assetId", void 0);
__decorate([
    Column({ type: 'text', default: null }),
    __metadata("design:type", Object)
], ActivityTable.prototype, "comment", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], ActivityTable.prototype, "isLiked", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], ActivityTable.prototype, "updateId", void 0);
ActivityTable = __decorate([
    Table('activity'),
    UpdatedAtTrigger('activity_updatedAt'),
    Index({
        name: 'activity_like_idx',
        columns: ['assetId', 'userId', 'albumId'],
        unique: true,
        where: '("isLiked" = true)',
    }),
    Check({
        name: 'activity_like_check',
        expression: `(comment IS NULL AND "isLiked" = true) OR (comment IS NOT NULL AND "isLiked" = false)`,
    }),
    ForeignKeyConstraint({
        columns: ['albumId', 'assetId'],
        referenceTable: () => AlbumAssetTable,
        referenceColumns: ['albumId', 'assetId'],
        onUpdate: 'NO ACTION',
        onDelete: 'CASCADE',
    })
], ActivityTable);
export { ActivityTable };
//# sourceMappingURL=activity.table.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, BeforeUpdateTrigger, Column, DeleteDateColumn, ForeignKeyColumn, Index, PrimaryGeneratedColumn, Table, TriggerFunction, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn } from "../../decorators.js";
import { SourceType } from "../../enum.js";
import { asset_face_source_type, asset_visibility_enum } from "../enums.js";
import { asset_face_audit, asset_face_set_asset_state, updated_at } from "../functions.js";
import { AssetTable } from "./asset.table.js";
import { PersonGroupTable } from "./person-group.table.js";
let AssetFaceTable = class AssetFaceTable {
    id;
    assetId;
    personGroupId;
    imageWidth;
    imageHeight;
    boundingBoxX1;
    boundingBoxY1;
    boundingBoxX2;
    boundingBoxY2;
    sourceType;
    deletedAt;
    updatedAt;
    updateId;
    isVisible;
    ownerId;
    assetVisibility;
    assetDeletedAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        index: false,
    }),
    __metadata("design:type", String)
], AssetFaceTable.prototype, "assetId", void 0);
__decorate([
    ForeignKeyColumn(() => PersonGroupTable, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
        nullable: true,
        index: false,
    }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "personGroupId", void 0);
__decorate([
    Column({ default: 0, type: 'integer' }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "imageWidth", void 0);
__decorate([
    Column({ default: 0, type: 'integer' }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "imageHeight", void 0);
__decorate([
    Column({ default: 0, type: 'integer' }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "boundingBoxX1", void 0);
__decorate([
    Column({ default: 0, type: 'integer' }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "boundingBoxY1", void 0);
__decorate([
    Column({ default: 0, type: 'integer' }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "boundingBoxX2", void 0);
__decorate([
    Column({ default: 0, type: 'integer' }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "boundingBoxY2", void 0);
__decorate([
    Column({ default: SourceType.MachineLearning, enum: asset_face_source_type }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "sourceType", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "deletedAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "updateId", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "isVisible", void 0);
__decorate([
    Column({ type: 'uuid' }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "ownerId", void 0);
__decorate([
    Column({ enum: asset_visibility_enum }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "assetVisibility", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], AssetFaceTable.prototype, "assetDeletedAt", void 0);
AssetFaceTable = __decorate([
    Table({ name: 'asset_face' }),
    BeforeUpdateTrigger({
        name: 'asset_face_updatedAt',
        scope: 'row',
        function: updated_at,
        when: '(OLD."ownerId", OLD."assetVisibility", OLD."assetDeletedAt") IS NOT DISTINCT FROM (NEW."ownerId", NEW."assetVisibility", NEW."assetDeletedAt")',
    }),
    TriggerFunction({ timing: 'before', actions: ['insert'], scope: 'row', function: asset_face_set_asset_state }),
    AfterDeleteTrigger({
        scope: 'statement',
        function: asset_face_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    }),
    Index({ name: 'asset_face_assetId_personGroupId_idx', columns: ['assetId', 'personGroupId'] }),
    Index({
        name: 'asset_face_personGroupId_assetId_notDeleted_isVisible_idx',
        columns: ['personGroupId', 'assetId'],
        where: '"deletedAt" IS NULL AND "isVisible" IS TRUE',
    }),
    Index({ columns: ['personGroupId', 'assetId'] }),
    Index({
        name: 'asset_face_personGroupId_ownerId_assetId_timeline_idx',
        columns: ['personGroupId', 'ownerId', 'assetId'],
        where: `"deletedAt" IS NULL AND "isVisible" IS TRUE AND "assetVisibility" = 'timeline' AND "assetDeletedAt" IS NULL`,
    })
], AssetFaceTable);
export { AssetFaceTable };
//# sourceMappingURL=asset-face.table.js.map
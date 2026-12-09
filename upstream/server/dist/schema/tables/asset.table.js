var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, AfterUpdateTrigger, Column, CreateDateColumn, DeleteDateColumn, ForeignKeyColumn, Index, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { AssetStatus, AssetType, AssetVisibility, ChecksumAlgorithm } from "../../enum.js";
import { asset_checksum_algorithm_enum, asset_visibility_enum, assets_status_enum } from "../enums.js";
import { asset_delete_audit, asset_face_update_asset_state } from "../functions.js";
import { LibraryTable } from "./library.table.js";
import { StackTable } from "./stack.table.js";
import { UserTable } from "./user.table.js";
import { ASSET_CHECKSUM_CONSTRAINT } from "../../utils/database.js";
let AssetTable = class AssetTable {
    id;
    ownerId;
    type;
    originalPath;
    fileCreatedAt;
    fileModifiedAt;
    isFavorite;
    duration;
    checksum;
    checksumAlgorithm;
    livePhotoVideoId;
    updatedAt;
    createdAt;
    originalFileName;
    thumbhash;
    isOffline;
    libraryId;
    isExternal;
    deletedAt;
    localDateTime;
    stackId;
    duplicateId;
    status;
    updateId;
    visibility;
    width;
    height;
    isEdited;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], AssetTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], AssetTable.prototype, "ownerId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AssetTable.prototype, "type", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AssetTable.prototype, "originalPath", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', index: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "fileCreatedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone' }),
    __metadata("design:type", Object)
], AssetTable.prototype, "fileModifiedAt", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], AssetTable.prototype, "isFavorite", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "duration", void 0);
__decorate([
    Column({ type: 'bytea', index: true }),
    __metadata("design:type", Buffer)
], AssetTable.prototype, "checksum", void 0);
__decorate([
    Column({ enum: asset_checksum_algorithm_enum }),
    __metadata("design:type", String)
], AssetTable.prototype, "checksumAlgorithm", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { nullable: true, onUpdate: 'CASCADE', onDelete: 'SET NULL' }),
    __metadata("design:type", Object)
], AssetTable.prototype, "livePhotoVideoId", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], AssetTable.prototype, "updatedAt", void 0);
__decorate([
    CreateDateColumn({ index: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "createdAt", void 0);
__decorate([
    Column({ index: true }),
    __metadata("design:type", String)
], AssetTable.prototype, "originalFileName", void 0);
__decorate([
    Column({ type: 'bytea', nullable: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "thumbhash", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], AssetTable.prototype, "isOffline", void 0);
__decorate([
    ForeignKeyColumn(() => LibraryTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "libraryId", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], AssetTable.prototype, "isExternal", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Object)
], AssetTable.prototype, "deletedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone' }),
    __metadata("design:type", Object)
], AssetTable.prototype, "localDateTime", void 0);
__decorate([
    ForeignKeyColumn(() => StackTable, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' }),
    __metadata("design:type", Object)
], AssetTable.prototype, "stackId", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true, index: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "duplicateId", void 0);
__decorate([
    Column({ enum: assets_status_enum, default: AssetStatus.Active }),
    __metadata("design:type", Object)
], AssetTable.prototype, "status", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "updateId", void 0);
__decorate([
    Column({ enum: asset_visibility_enum, default: AssetVisibility.Timeline }),
    __metadata("design:type", Object)
], AssetTable.prototype, "visibility", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "width", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetTable.prototype, "height", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], AssetTable.prototype, "isEdited", void 0);
AssetTable = __decorate([
    Table('asset'),
    UpdatedAtTrigger('asset_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: asset_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    }),
    AfterUpdateTrigger({
        scope: 'row',
        function: asset_face_update_asset_state,
        when: '(OLD."ownerId", OLD."visibility", OLD."deletedAt") IS DISTINCT FROM (NEW."ownerId", NEW."visibility", NEW."deletedAt")',
    }),
    Index({
        name: ASSET_CHECKSUM_CONSTRAINT,
        columns: ['ownerId', 'checksum'],
        unique: true,
        where: '"libraryId" IS NULL',
    }),
    Index({
        columns: ['ownerId', 'libraryId', 'checksum'],
        unique: true,
        where: '"libraryId" IS NOT NULL',
    }),
    Index({
        name: 'asset_localDateTime_idx',
        expression: `("localDateTime" at time zone 'UTC')::date`,
    }),
    Index({
        name: 'asset_localDateTime_month_idx',
        expression: `date_trunc('MONTH'::text, ("localDateTime" AT TIME ZONE 'UTC'::text)) AT TIME ZONE 'UTC'::text`,
    }),
    Index({ columns: ['originalPath', 'libraryId'] }),
    Index({ columns: ['id', 'stackId'] }),
    Index({ columns: ['ownerId', 'updateId'] }),
    Index({
        name: 'asset_originalFilename_trigram_idx',
        using: 'gin',
        expression: 'f_unaccent("originalFileName") gin_trgm_ops',
    }),
    Index({
        name: 'asset_id_timeline_notDeleted_idx',
        columns: ['id'],
        where: `visibility = 'timeline' AND "deletedAt" IS NULL`,
    })
], AssetTable);
export { AssetTable };
//# sourceMappingURL=asset.table.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, ForeignKeyColumn, Index, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { AssetTable } from "./asset.table.js";
let AssetExifTable = class AssetExifTable {
    assetId;
    make;
    model;
    exifImageWidth;
    exifImageHeight;
    fileSizeInByte;
    orientation;
    dateTimeOriginal;
    modifyDate;
    lensModel;
    fNumber;
    focalLength;
    iso;
    latitude;
    longitude;
    city;
    state;
    country;
    description;
    fps;
    exposureTime;
    livePhotoCID;
    timeZone;
    projectionType;
    profileDescription;
    colorspace;
    bitsPerSample;
    autoStackId;
    rating;
    tags;
    updatedAt;
    updateId;
    lockedProperties;
};
__decorate([
    ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], AssetExifTable.prototype, "assetId", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "make", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "model", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "exifImageWidth", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "exifImageHeight", void 0);
__decorate([
    Column({ type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "fileSizeInByte", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "orientation", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "dateTimeOriginal", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "modifyDate", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "lensModel", void 0);
__decorate([
    Column({ type: 'double precision', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "fNumber", void 0);
__decorate([
    Column({ type: 'double precision', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "focalLength", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "iso", void 0);
__decorate([
    Column({ type: 'double precision', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "latitude", void 0);
__decorate([
    Column({ type: 'double precision', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "longitude", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true, index: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "city", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "state", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "country", void 0);
__decorate([
    Column({ type: 'text', default: '' }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "description", void 0);
__decorate([
    Column({ type: 'double precision', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "fps", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "exposureTime", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true, index: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "livePhotoCID", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "timeZone", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "projectionType", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "profileDescription", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "colorspace", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "bitsPerSample", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true, index: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "autoStackId", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "rating", void 0);
__decorate([
    Column({ type: 'character varying', array: true, nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "tags", void 0);
__decorate([
    UpdateDateColumn({ default: () => 'clock_timestamp()' }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "updateId", void 0);
__decorate([
    Column({ type: 'character varying', array: true, nullable: true }),
    __metadata("design:type", Object)
], AssetExifTable.prototype, "lockedProperties", void 0);
AssetExifTable = __decorate([
    Table('asset_exif'),
    Index({
        name: 'IDX_asset_exif_gist_earthcoord',
        using: 'gist',
        expression: 'll_to_earth_public(latitude, longitude)',
    }),
    UpdatedAtTrigger('asset_exif_updatedAt')
], AssetExifTable);
export { AssetExifTable };
//# sourceMappingURL=asset-exif.table.js.map
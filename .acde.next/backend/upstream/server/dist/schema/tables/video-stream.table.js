var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, Index, PrimaryColumn, PrimaryGeneratedColumn, Table, } from '@immich/sql-tools';
import { video_stream_variant_codec_enum } from "../enums.js";
import { AssetTable } from "./asset.table.js";
let VideoStreamSessionTable = class VideoStreamSessionTable {
    id;
    assetId;
    expiresAt;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], VideoStreamSessionTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE' }),
    __metadata("design:type", String)
], VideoStreamSessionTable.prototype, "assetId", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', index: true }),
    __metadata("design:type", Object)
], VideoStreamSessionTable.prototype, "expiresAt", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], VideoStreamSessionTable.prototype, "createdAt", void 0);
VideoStreamSessionTable = __decorate([
    Table('video_stream_session')
], VideoStreamSessionTable);
export { VideoStreamSessionTable };
let VideoStreamVariantTable = class VideoStreamVariantTable {
    id;
    sessionId;
    createdAt;
    bitrate;
    codec;
    resolution;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], VideoStreamVariantTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => VideoStreamSessionTable, { onDelete: 'CASCADE', index: false }),
    __metadata("design:type", String)
], VideoStreamVariantTable.prototype, "sessionId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], VideoStreamVariantTable.prototype, "createdAt", void 0);
__decorate([
    Column({ type: 'integer' }),
    __metadata("design:type", Number)
], VideoStreamVariantTable.prototype, "bitrate", void 0);
__decorate([
    Column({ enum: video_stream_variant_codec_enum }),
    __metadata("design:type", String)
], VideoStreamVariantTable.prototype, "codec", void 0);
__decorate([
    Column({ type: 'smallint' }),
    __metadata("design:type", Number)
], VideoStreamVariantTable.prototype, "resolution", void 0);
VideoStreamVariantTable = __decorate([
    Index({ columns: ['sessionId', 'bitrate', 'resolution', 'codec'], unique: true }),
    Table('video_stream_variant')
], VideoStreamVariantTable);
export { VideoStreamVariantTable };
let VideoStreamSegmentTable = class VideoStreamSegmentTable {
    variantId;
    index;
    durationUs;
};
__decorate([
    ForeignKeyColumn(() => VideoStreamVariantTable, { onDelete: 'CASCADE', primary: true, index: false }),
    __metadata("design:type", String)
], VideoStreamSegmentTable.prototype, "variantId", void 0);
__decorate([
    PrimaryColumn({ type: 'integer' }),
    __metadata("design:type", Number)
], VideoStreamSegmentTable.prototype, "index", void 0);
__decorate([
    Column({ type: 'integer' }),
    __metadata("design:type", Number)
], VideoStreamSegmentTable.prototype, "durationUs", void 0);
VideoStreamSegmentTable = __decorate([
    Table('video_stream_segment')
], VideoStreamSegmentTable);
export { VideoStreamSegmentTable };
//# sourceMappingURL=video-stream.table.js.map
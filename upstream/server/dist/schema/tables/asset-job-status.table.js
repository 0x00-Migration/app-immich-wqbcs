var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, ForeignKeyColumn, Table } from '@immich/sql-tools';
import { AssetTable } from "./asset.table.js";
let AssetJobStatusTable = class AssetJobStatusTable {
    assetId;
    facesRecognizedAt;
    metadataExtractedAt;
    duplicatesDetectedAt;
    ocrAt;
};
__decorate([
    ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], AssetJobStatusTable.prototype, "assetId", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], AssetJobStatusTable.prototype, "facesRecognizedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], AssetJobStatusTable.prototype, "metadataExtractedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], AssetJobStatusTable.prototype, "duplicatesDetectedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], AssetJobStatusTable.prototype, "ocrAt", void 0);
AssetJobStatusTable = __decorate([
    Table('asset_job_status')
], AssetJobStatusTable);
export { AssetJobStatusTable };
//# sourceMappingURL=asset-job-status.table.js.map
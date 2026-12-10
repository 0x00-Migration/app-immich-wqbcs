var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, ForeignKeyColumn, Index, Table } from '@immich/sql-tools';
import { AssetFaceTable } from "./asset-face.table.js";
let FaceSearchTable = class FaceSearchTable {
    faceId;
    embedding;
};
__decorate([
    ForeignKeyColumn(() => AssetFaceTable, { onDelete: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], FaceSearchTable.prototype, "faceId", void 0);
__decorate([
    Column({ type: 'vector', length: 512, synchronize: false }),
    __metadata("design:type", String)
], FaceSearchTable.prototype, "embedding", void 0);
FaceSearchTable = __decorate([
    Table({ name: 'face_search' }),
    Index({
        name: 'face_index',
        using: 'hnsw',
        expression: `embedding vector_cosine_ops`,
        with: 'ef_construction = 300, m = 16',
    })
], FaceSearchTable);
export { FaceSearchTable };
//# sourceMappingURL=face-search.table.js.map
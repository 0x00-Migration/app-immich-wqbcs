var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, PrimaryGeneratedColumn, Table, Unique } from '@immich/sql-tools';
let MoveTable = class MoveTable {
    id;
    entityId;
    pathType;
    oldPath;
    newPath;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], MoveTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], MoveTable.prototype, "entityId", void 0);
__decorate([
    Column({ type: 'character varying' }),
    __metadata("design:type", String)
], MoveTable.prototype, "pathType", void 0);
__decorate([
    Column({ type: 'character varying' }),
    __metadata("design:type", String)
], MoveTable.prototype, "oldPath", void 0);
__decorate([
    Column({ type: 'character varying' }),
    __metadata("design:type", String)
], MoveTable.prototype, "newPath", void 0);
MoveTable = __decorate([
    Table('move_history'),
    Unique({ name: 'UQ_entityId_pathType', columns: ['entityId', 'pathType'] }),
    Unique({ name: 'UQ_newPath', columns: ['newPath'] })
], MoveTable);
export { MoveTable };
//# sourceMappingURL=move.table.js.map
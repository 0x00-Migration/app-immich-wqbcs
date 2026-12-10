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
import { UserTable } from "./user.table.js";
let LibraryTable = class LibraryTable {
    id;
    name;
    ownerId;
    importPaths;
    exclusionPatterns;
    createdAt;
    updatedAt;
    deletedAt;
    refreshedAt;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], LibraryTable.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], LibraryTable.prototype, "name", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], LibraryTable.prototype, "ownerId", void 0);
__decorate([
    Column({ type: 'text', array: true }),
    __metadata("design:type", Array)
], LibraryTable.prototype, "importPaths", void 0);
__decorate([
    Column({ type: 'text', array: true }),
    __metadata("design:type", Array)
], LibraryTable.prototype, "exclusionPatterns", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], LibraryTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], LibraryTable.prototype, "updatedAt", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Object)
], LibraryTable.prototype, "deletedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], LibraryTable.prototype, "refreshedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], LibraryTable.prototype, "updateId", void 0);
LibraryTable = __decorate([
    Table('library'),
    UpdatedAtTrigger('library_updatedAt')
], LibraryTable);
export { LibraryTable };
//# sourceMappingURL=library.table.js.map
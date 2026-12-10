var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, Unique, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { UserTable } from "./user.table.js";
let TagTable = class TagTable {
    id;
    userId;
    value;
    createdAt;
    updatedAt;
    color;
    parentId;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], TagTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, {
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        index: false,
    }),
    __metadata("design:type", String)
], TagTable.prototype, "userId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], TagTable.prototype, "value", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], TagTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], TagTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true, default: null }),
    __metadata("design:type", Object)
], TagTable.prototype, "color", void 0);
__decorate([
    ForeignKeyColumn(() => TagTable, { nullable: true, onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], TagTable.prototype, "parentId", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], TagTable.prototype, "updateId", void 0);
TagTable = __decorate([
    Table('tag'),
    UpdatedAtTrigger('tag_updatedAt'),
    Unique({ columns: ['userId', 'value'] })
], TagTable);
export { TagTable };
//# sourceMappingURL=tag.table.js.map
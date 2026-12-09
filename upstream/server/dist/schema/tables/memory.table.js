var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, Column, CreateDateColumn, DeleteDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { MemoryType } from "../../enum.js";
import { memory_delete_audit } from "../functions.js";
import { UserTable } from "./user.table.js";
let MemoryTable = class MemoryTable {
    id;
    createdAt;
    updatedAt;
    deletedAt;
    ownerId;
    type;
    data;
    isSaved;
    memoryAt;
    seenAt;
    showAt;
    hideAt;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], MemoryTable.prototype, "id", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], MemoryTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], MemoryTable.prototype, "updatedAt", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Object)
], MemoryTable.prototype, "deletedAt", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], MemoryTable.prototype, "ownerId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], MemoryTable.prototype, "type", void 0);
__decorate([
    Column({ type: 'jsonb' }),
    __metadata("design:type", Object)
], MemoryTable.prototype, "data", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], MemoryTable.prototype, "isSaved", void 0);
__decorate([
    Column({ type: 'timestamp with time zone' }),
    __metadata("design:type", Object)
], MemoryTable.prototype, "memoryAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], MemoryTable.prototype, "seenAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], MemoryTable.prototype, "showAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], MemoryTable.prototype, "hideAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], MemoryTable.prototype, "updateId", void 0);
MemoryTable = __decorate([
    Table('memory'),
    UpdatedAtTrigger('memory_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: memory_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    })
], MemoryTable);
export { MemoryTable };
//# sourceMappingURL=memory.table.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { WorkflowTrigger } from '@immich/plugin-sdk';
import { Column, CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { UserTable } from "./user.table.js";
let WorkflowTable = class WorkflowTable {
    id;
    ownerId;
    trigger;
    name;
    description;
    createdAt;
    updatedAt;
    updateId;
    enabled;
    logging;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], WorkflowTable.prototype, "ownerId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], WorkflowTable.prototype, "trigger", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "name", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "description", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "updateId", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "enabled", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], WorkflowTable.prototype, "logging", void 0);
WorkflowTable = __decorate([
    Table('workflow'),
    UpdatedAtTrigger('workflow_updatedAt')
], WorkflowTable);
export { WorkflowTable };
//# sourceMappingURL=workflow.table.js.map
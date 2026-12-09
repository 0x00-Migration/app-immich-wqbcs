var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, } from '@immich/sql-tools';
import { WorkflowResult } from "../../enum.js";
import { WorkflowStepTable } from "./workflow-step.table.js";
import { WorkflowTable } from "./workflow.table.js";
let WorkflowLogTable = class WorkflowLogTable {
    id;
    createdAt;
    workflowId;
    result;
    workflowStepId;
    triggerDataId;
    runId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], WorkflowLogTable.prototype, "id", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], WorkflowLogTable.prototype, "createdAt", void 0);
__decorate([
    ForeignKeyColumn(() => WorkflowTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', index: true }),
    __metadata("design:type", String)
], WorkflowLogTable.prototype, "workflowId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], WorkflowLogTable.prototype, "result", void 0);
__decorate([
    ForeignKeyColumn(() => WorkflowStepTable, { onDelete: 'SET NULL', onUpdate: 'CASCADE', nullable: true }),
    __metadata("design:type", Object)
], WorkflowLogTable.prototype, "workflowStepId", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WorkflowLogTable.prototype, "triggerDataId", void 0);
__decorate([
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], WorkflowLogTable.prototype, "runId", void 0);
WorkflowLogTable = __decorate([
    Table('workflow_log')
], WorkflowLogTable);
export { WorkflowLogTable };
//# sourceMappingURL=workflow-log.table.js.map
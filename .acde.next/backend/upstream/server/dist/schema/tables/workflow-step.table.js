var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, ForeignKeyColumn, PrimaryGeneratedColumn, Table } from '@immich/sql-tools';
import { PluginMethodTable } from "./plugin-method.table.js";
import { WorkflowTable } from "./workflow.table.js";
let WorkflowStepTable = class WorkflowStepTable {
    id;
    enabled;
    workflowId;
    pluginMethodId;
    config;
    order;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", Object)
], WorkflowStepTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], WorkflowStepTable.prototype, "enabled", void 0);
__decorate([
    ForeignKeyColumn(() => WorkflowTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], WorkflowStepTable.prototype, "workflowId", void 0);
__decorate([
    ForeignKeyColumn(() => PluginMethodTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], WorkflowStepTable.prototype, "pluginMethodId", void 0);
__decorate([
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], WorkflowStepTable.prototype, "config", void 0);
__decorate([
    Column({ type: 'integer' }),
    __metadata("design:type", Number)
], WorkflowStepTable.prototype, "order", void 0);
WorkflowStepTable = __decorate([
    Table('workflow_step')
], WorkflowStepTable);
export { WorkflowStepTable };
//# sourceMappingURL=workflow-step.table.js.map
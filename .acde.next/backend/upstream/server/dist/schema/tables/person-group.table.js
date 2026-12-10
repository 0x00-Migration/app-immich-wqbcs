var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { CreateIdColumn, UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { person_group_delete_audit } from "../functions.js";
import { ClusterGroupTable } from "./cluster-group.table.js";
let PersonGroupTable = class PersonGroupTable {
    id;
    clusterGroupId;
    createdAt;
    createId;
    updatedAt;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], PersonGroupTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => ClusterGroupTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], PersonGroupTable.prototype, "clusterGroupId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], PersonGroupTable.prototype, "createdAt", void 0);
__decorate([
    CreateIdColumn({ index: true }),
    __metadata("design:type", Object)
], PersonGroupTable.prototype, "createId", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], PersonGroupTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], PersonGroupTable.prototype, "updateId", void 0);
PersonGroupTable = __decorate([
    Table('person_group'),
    UpdatedAtTrigger('person_group_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: person_group_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    })
], PersonGroupTable);
export { PersonGroupTable };
//# sourceMappingURL=person-group.table.js.map
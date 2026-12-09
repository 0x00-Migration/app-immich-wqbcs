var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Table } from '@immich/sql-tools';
import { PrimaryGeneratedUuidV7Column } from "../../decorators.js";
let PersonGroupAuditTable = class PersonGroupAuditTable {
    id;
    personGroupId;
    clusterGroupId;
    deletedAt;
};
__decorate([
    PrimaryGeneratedUuidV7Column(),
    __metadata("design:type", Object)
], PersonGroupAuditTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'uuid', index: true }),
    __metadata("design:type", String)
], PersonGroupAuditTable.prototype, "personGroupId", void 0);
__decorate([
    Column({ type: 'uuid', index: true }),
    __metadata("design:type", String)
], PersonGroupAuditTable.prototype, "clusterGroupId", void 0);
__decorate([
    CreateDateColumn({ default: () => 'clock_timestamp()', index: true }),
    __metadata("design:type", Object)
], PersonGroupAuditTable.prototype, "deletedAt", void 0);
PersonGroupAuditTable = __decorate([
    Table('person_group_audit')
], PersonGroupAuditTable);
export { PersonGroupAuditTable };
//# sourceMappingURL=person-group-audit.table.js.map
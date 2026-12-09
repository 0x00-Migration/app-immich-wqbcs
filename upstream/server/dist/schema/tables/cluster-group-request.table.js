var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, Unique, } from '@immich/sql-tools';
import { ClusterGroupTable } from "./cluster-group.table.js";
import { UserTable } from "./user.table.js";
let ClusterGroupRequestTable = class ClusterGroupRequestTable {
    id;
    clusterGroupId;
    userId;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], ClusterGroupRequestTable.prototype, "id", void 0);
__decorate([
    ForeignKeyColumn(() => ClusterGroupTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], ClusterGroupRequestTable.prototype, "clusterGroupId", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], ClusterGroupRequestTable.prototype, "userId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], ClusterGroupRequestTable.prototype, "createdAt", void 0);
ClusterGroupRequestTable = __decorate([
    Table('cluster_group_request'),
    Unique({ columns: ['clusterGroupId', 'userId'] })
], ClusterGroupRequestTable);
export { ClusterGroupRequestTable };
//# sourceMappingURL=cluster-group-request.table.js.map
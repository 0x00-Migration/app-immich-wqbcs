var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, Column, CreateDateColumn, ForeignKeyColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { CreateIdColumn, UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { partner_delete_audit } from "../functions.js";
import { UserTable } from "./user.table.js";
let PartnerTable = class PartnerTable {
    sharedById;
    sharedWithId;
    createdAt;
    createId;
    updatedAt;
    inTimeline;
    updateId;
};
__decorate([
    ForeignKeyColumn(() => UserTable, {
        onDelete: 'CASCADE',
        primary: true,
        index: false,
    }),
    __metadata("design:type", String)
], PartnerTable.prototype, "sharedById", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], PartnerTable.prototype, "sharedWithId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], PartnerTable.prototype, "createdAt", void 0);
__decorate([
    CreateIdColumn({ index: true }),
    __metadata("design:type", Object)
], PartnerTable.prototype, "createId", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], PartnerTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], PartnerTable.prototype, "inTimeline", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], PartnerTable.prototype, "updateId", void 0);
PartnerTable = __decorate([
    Table('partner'),
    UpdatedAtTrigger('partner_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: partner_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    })
], PartnerTable);
export { PartnerTable };
//# sourceMappingURL=partner.table.js.map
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
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { stack_delete_audit } from "../functions.js";
import { AssetTable } from "./asset.table.js";
import { UserTable } from "./user.table.js";
let StackTable = class StackTable {
    id;
    createdAt;
    updatedAt;
    updateId;
    primaryAssetId;
    ownerId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], StackTable.prototype, "id", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], StackTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], StackTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], StackTable.prototype, "updateId", void 0);
__decorate([
    ForeignKeyColumn(() => AssetTable, { nullable: false, unique: true }),
    __metadata("design:type", String)
], StackTable.prototype, "primaryAssetId", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], StackTable.prototype, "ownerId", void 0);
StackTable = __decorate([
    Table('stack'),
    UpdatedAtTrigger('stack_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: stack_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    })
], StackTable);
export { StackTable };
//# sourceMappingURL=stack.table.js.map
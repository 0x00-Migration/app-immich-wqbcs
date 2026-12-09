var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { UserTable } from "./user.table.js";
let ApiKeyTable = class ApiKeyTable {
    id;
    name;
    key;
    userId;
    createdAt;
    updatedAt;
    permissions;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], ApiKeyTable.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], ApiKeyTable.prototype, "name", void 0);
__decorate([
    Column({ type: 'bytea', index: true }),
    __metadata("design:type", Buffer)
], ApiKeyTable.prototype, "key", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE' }),
    __metadata("design:type", String)
], ApiKeyTable.prototype, "userId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], ApiKeyTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], ApiKeyTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ array: true, type: 'character varying' }),
    __metadata("design:type", Array)
], ApiKeyTable.prototype, "permissions", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], ApiKeyTable.prototype, "updateId", void 0);
ApiKeyTable = __decorate([
    Table('api_key'),
    UpdatedAtTrigger('api_key_updatedAt')
], ApiKeyTable);
export { ApiKeyTable };
//# sourceMappingURL=api-key.table.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, Column, CreateDateColumn, DeleteDateColumn, ForeignKeyColumn, Index, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { UserStatus } from "../../enum.js";
import { user_delete_audit } from "../functions.js";
import { ClusterGroupTable } from "./cluster-group.table.js";
let UserTable = class UserTable {
    id;
    email;
    password;
    pinCode;
    createdAt;
    profileImagePath;
    isAdmin;
    shouldChangePassword;
    avatarColor;
    deletedAt;
    oauthId;
    updatedAt;
    storageLabel;
    name;
    quotaSizeInBytes;
    quotaUsageInBytes;
    status;
    profileChangedAt;
    updateId;
    clusterGroupId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], UserTable.prototype, "id", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], UserTable.prototype, "email", void 0);
__decorate([
    Column({ nullable: true, default: null }),
    __metadata("design:type", Object)
], UserTable.prototype, "password", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Object)
], UserTable.prototype, "pinCode", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], UserTable.prototype, "createdAt", void 0);
__decorate([
    Column({ default: '' }),
    __metadata("design:type", Object)
], UserTable.prototype, "profileImagePath", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], UserTable.prototype, "isAdmin", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], UserTable.prototype, "shouldChangePassword", void 0);
__decorate([
    Column({ default: null }),
    __metadata("design:type", Object)
], UserTable.prototype, "avatarColor", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Object)
], UserTable.prototype, "deletedAt", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Object)
], UserTable.prototype, "oauthId", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], UserTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ unique: true, nullable: true, default: null }),
    __metadata("design:type", Object)
], UserTable.prototype, "storageLabel", void 0);
__decorate([
    Column({ default: '' }),
    __metadata("design:type", String)
], UserTable.prototype, "name", void 0);
__decorate([
    Column({ type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], UserTable.prototype, "quotaSizeInBytes", void 0);
__decorate([
    Column({ type: 'bigint', default: 0 }),
    __metadata("design:type", Object)
], UserTable.prototype, "quotaUsageInBytes", void 0);
__decorate([
    Column({ type: 'character varying', default: UserStatus.Active }),
    __metadata("design:type", Object)
], UserTable.prototype, "status", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', default: () => 'now()' }),
    __metadata("design:type", Object)
], UserTable.prototype, "profileChangedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], UserTable.prototype, "updateId", void 0);
__decorate([
    ForeignKeyColumn(() => ClusterGroupTable, { onUpdate: 'CASCADE', nullable: false }),
    __metadata("design:type", String)
], UserTable.prototype, "clusterGroupId", void 0);
UserTable = __decorate([
    Table('user'),
    UpdatedAtTrigger('user_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: user_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    }),
    Index({ columns: ['updatedAt', 'id'] })
], UserTable);
export { UserTable };
//# sourceMappingURL=user.table.js.map
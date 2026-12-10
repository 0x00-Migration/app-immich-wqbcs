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
let PasskeyTable = class PasskeyTable {
    id;
    name;
    credentialId;
    publicKey;
    counter;
    transports;
    backedUp;
    deviceType;
    userId;
    createdAt;
    updatedAt;
    usedAt;
    updateId;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "name", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], PasskeyTable.prototype, "credentialId", void 0);
__decorate([
    Column({ type: 'bytea' }),
    __metadata("design:type", Buffer)
], PasskeyTable.prototype, "publicKey", void 0);
__decorate([
    Column({ type: 'bigint', default: 0 }),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "counter", void 0);
__decorate([
    Column({ array: true, type: 'character varying' }),
    __metadata("design:type", Array)
], PasskeyTable.prototype, "transports", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "backedUp", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PasskeyTable.prototype, "deviceType", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE' }),
    __metadata("design:type", String)
], PasskeyTable.prototype, "userId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "usedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], PasskeyTable.prototype, "updateId", void 0);
PasskeyTable = __decorate([
    Table('passkey'),
    UpdatedAtTrigger('passkey_updatedAt')
], PasskeyTable);
export { PasskeyTable };
//# sourceMappingURL=passkey.table.js.map
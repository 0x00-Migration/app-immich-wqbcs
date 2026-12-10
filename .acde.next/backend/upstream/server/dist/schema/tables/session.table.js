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
let SessionTable = class SessionTable {
    id;
    token;
    createdAt;
    updatedAt;
    expiresAt;
    userId;
    parentId;
    deviceType;
    deviceOS;
    appVersion;
    updateId;
    isPendingSyncReset;
    pinExpiresAt;
    oauthSid;
    oauthBearerToken;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], SessionTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'bytea', index: true }),
    __metadata("design:type", Buffer)
], SessionTable.prototype, "token", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], SessionTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], SessionTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], SessionTable.prototype, "expiresAt", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE' }),
    __metadata("design:type", String)
], SessionTable.prototype, "userId", void 0);
__decorate([
    ForeignKeyColumn(() => SessionTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', nullable: true }),
    __metadata("design:type", Object)
], SessionTable.prototype, "parentId", void 0);
__decorate([
    Column({ default: '' }),
    __metadata("design:type", Object)
], SessionTable.prototype, "deviceType", void 0);
__decorate([
    Column({ default: '' }),
    __metadata("design:type", Object)
], SessionTable.prototype, "deviceOS", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Object)
], SessionTable.prototype, "appVersion", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], SessionTable.prototype, "updateId", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], SessionTable.prototype, "isPendingSyncReset", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], SessionTable.prototype, "pinExpiresAt", void 0);
__decorate([
    Column({ nullable: true, index: true }),
    __metadata("design:type", Object)
], SessionTable.prototype, "oauthSid", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Object)
], SessionTable.prototype, "oauthBearerToken", void 0);
SessionTable = __decorate([
    Table({ name: 'session' }),
    UpdatedAtTrigger('session_updatedAt')
], SessionTable);
export { SessionTable };
//# sourceMappingURL=session.table.js.map
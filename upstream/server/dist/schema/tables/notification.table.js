var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, DeleteDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { NotificationLevel } from "../../enum.js";
import { UserTable } from "./user.table.js";
let NotificationTable = class NotificationTable {
    id;
    createdAt;
    updatedAt;
    deletedAt;
    updateId;
    userId;
    level;
    type;
    data;
    title;
    description;
    readAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], NotificationTable.prototype, "id", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], NotificationTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], NotificationTable.prototype, "updatedAt", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Object)
], NotificationTable.prototype, "deletedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], NotificationTable.prototype, "updateId", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', nullable: true }),
    __metadata("design:type", String)
], NotificationTable.prototype, "userId", void 0);
__decorate([
    Column({ default: NotificationLevel.Info }),
    __metadata("design:type", Object)
], NotificationTable.prototype, "level", void 0);
__decorate([
    Column({ default: NotificationLevel.Info }),
    __metadata("design:type", Object)
], NotificationTable.prototype, "type", void 0);
__decorate([
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], NotificationTable.prototype, "data", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], NotificationTable.prototype, "title", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], NotificationTable.prototype, "description", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], NotificationTable.prototype, "readAt", void 0);
NotificationTable = __decorate([
    Table('notification'),
    UpdatedAtTrigger('notification_updatedAt')
], NotificationTable);
export { NotificationTable };
//# sourceMappingURL=notification.table.js.map
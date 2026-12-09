var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, PrimaryColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { SyncEntityType } from "../../enum.js";
import { SessionTable } from "./session.table.js";
let SessionSyncCheckpointTable = class SessionSyncCheckpointTable {
    sessionId;
    type;
    createdAt;
    updatedAt;
    ack;
    updateId;
};
__decorate([
    ForeignKeyColumn(() => SessionTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', primary: true }),
    __metadata("design:type", String)
], SessionSyncCheckpointTable.prototype, "sessionId", void 0);
__decorate([
    PrimaryColumn({ type: 'character varying' }),
    __metadata("design:type", String)
], SessionSyncCheckpointTable.prototype, "type", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], SessionSyncCheckpointTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], SessionSyncCheckpointTable.prototype, "updatedAt", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], SessionSyncCheckpointTable.prototype, "ack", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], SessionSyncCheckpointTable.prototype, "updateId", void 0);
SessionSyncCheckpointTable = __decorate([
    Table('session_sync_checkpoint'),
    UpdatedAtTrigger('session_sync_checkpoint_updatedAt')
], SessionSyncCheckpointTable);
export { SessionSyncCheckpointTable };
//# sourceMappingURL=sync-checkpoint.table.js.map
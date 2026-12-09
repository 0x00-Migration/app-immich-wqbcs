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
import { UserMetadataKey } from "../../enum.js";
let UserMetadataAuditTable = class UserMetadataAuditTable {
    id;
    userId;
    key;
    deletedAt;
};
__decorate([
    PrimaryGeneratedUuidV7Column(),
    __metadata("design:type", Object)
], UserMetadataAuditTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'uuid', indexName: 'IDX_user_metadata_audit_user_id' }),
    __metadata("design:type", String)
], UserMetadataAuditTable.prototype, "userId", void 0);
__decorate([
    Column({ indexName: 'IDX_user_metadata_audit_key' }),
    __metadata("design:type", String)
], UserMetadataAuditTable.prototype, "key", void 0);
__decorate([
    CreateDateColumn({ default: () => 'clock_timestamp()', indexName: 'IDX_user_metadata_audit_deleted_at' }),
    __metadata("design:type", Object)
], UserMetadataAuditTable.prototype, "deletedAt", void 0);
UserMetadataAuditTable = __decorate([
    Table('user_metadata_audit')
], UserMetadataAuditTable);
export { UserMetadataAuditTable };
//# sourceMappingURL=user-metadata-audit.table.js.map
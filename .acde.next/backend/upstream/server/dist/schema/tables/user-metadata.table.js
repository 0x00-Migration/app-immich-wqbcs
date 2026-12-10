var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, Column, ForeignKeyColumn, PrimaryColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { user_metadata_audit } from "../functions.js";
import { UserTable } from "./user.table.js";
let UserMetadataTable = class UserMetadataTable {
    userId;
    key;
    value;
    updateId;
    updatedAt;
};
__decorate([
    ForeignKeyColumn(() => UserTable, {
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        primary: true,
        index: false,
    }),
    __metadata("design:type", String)
], UserMetadataTable.prototype, "userId", void 0);
__decorate([
    PrimaryColumn({ type: 'character varying' }),
    __metadata("design:type", String)
], UserMetadataTable.prototype, "key", void 0);
__decorate([
    Column({ type: 'jsonb' }),
    __metadata("design:type", Object)
], UserMetadataTable.prototype, "value", void 0);
__decorate([
    UpdateIdColumn({ indexName: 'IDX_user_metadata_update_id' }),
    __metadata("design:type", Object)
], UserMetadataTable.prototype, "updateId", void 0);
__decorate([
    UpdateDateColumn({ indexName: 'IDX_user_metadata_updated_at' }),
    __metadata("design:type", Object)
], UserMetadataTable.prototype, "updatedAt", void 0);
UserMetadataTable = __decorate([
    UpdatedAtTrigger('user_metadata_updated_at'),
    Table('user_metadata'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: user_metadata_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() = 0',
    })
], UserMetadataTable);
export { UserMetadataTable };
//# sourceMappingURL=user-metadata.table.js.map
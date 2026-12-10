var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, AfterInsertTrigger, Column, CreateDateColumn, ForeignKeyColumn, Index, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { CreateIdColumn, UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { AlbumUserRole } from "../../enum.js";
import { album_user_role_enum } from "../enums.js";
import { album_user_after_insert, album_user_delete, album_user_delete_audit } from "../functions.js";
import { AlbumTable } from "./album.table.js";
import { UserTable } from "./user.table.js";
let AlbumUserTable = class AlbumUserTable {
    albumId;
    userId;
    role;
    createId;
    createdAt;
    updateId;
    updatedAt;
};
__decorate([
    ForeignKeyColumn(() => AlbumTable, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        nullable: false,
        primary: true,
    }),
    __metadata("design:type", String)
], AlbumUserTable.prototype, "albumId", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        nullable: false,
        primary: true,
    }),
    __metadata("design:type", String)
], AlbumUserTable.prototype, "userId", void 0);
__decorate([
    Column({ enum: album_user_role_enum, default: AlbumUserRole.Editor }),
    __metadata("design:type", Object)
], AlbumUserTable.prototype, "role", void 0);
__decorate([
    CreateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AlbumUserTable.prototype, "createId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], AlbumUserTable.prototype, "createdAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], AlbumUserTable.prototype, "updateId", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], AlbumUserTable.prototype, "updatedAt", void 0);
AlbumUserTable = __decorate([
    Table({ name: 'album_user' }),
    Index({
        name: 'album_user_unique_owner',
        columns: ['albumId'],
        unique: true,
        where: `role = 'owner'`,
    }),
    UpdatedAtTrigger('album_user_updatedAt'),
    AfterInsertTrigger({
        name: 'album_user_after_insert',
        scope: 'statement',
        referencingNewTableAs: 'inserted_rows',
        function: album_user_after_insert,
    }),
    AfterDeleteTrigger({
        scope: 'statement',
        function: album_user_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() <= 1',
    }),
    AfterDeleteTrigger({ scope: 'row', function: album_user_delete, referencingOldTableAs: 'old' })
], AlbumUserTable);
export { AlbumUserTable };
//# sourceMappingURL=album-user.table.js.map
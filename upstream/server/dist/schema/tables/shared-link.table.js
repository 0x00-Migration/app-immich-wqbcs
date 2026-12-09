var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, ForeignKeyColumn, PrimaryGeneratedColumn, Table, } from '@immich/sql-tools';
import { SharedLinkType } from "../../enum.js";
import { AlbumTable } from "./album.table.js";
import { UserTable } from "./user.table.js";
let SharedLinkTable = class SharedLinkTable {
    id;
    description;
    userId;
    key;
    type;
    createdAt;
    expiresAt;
    allowUpload;
    albumId;
    allowDownload;
    showExif;
    password;
    slug;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "description", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", String)
], SharedLinkTable.prototype, "userId", void 0);
__decorate([
    Column({ type: 'bytea', index: true, unique: true }),
    __metadata("design:type", Buffer)
], SharedLinkTable.prototype, "key", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], SharedLinkTable.prototype, "type", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "createdAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone', nullable: true }),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "expiresAt", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], SharedLinkTable.prototype, "allowUpload", void 0);
__decorate([
    ForeignKeyColumn(() => AlbumTable, { nullable: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "albumId", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "allowDownload", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "showExif", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true }),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "password", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true, unique: true }),
    __metadata("design:type", Object)
], SharedLinkTable.prototype, "slug", void 0);
SharedLinkTable = __decorate([
    Table('shared_link')
], SharedLinkTable);
export { SharedLinkTable };
//# sourceMappingURL=shared-link.table.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, PrimaryGeneratedColumn, Table, Unique, UpdateDateColumn, } from '@immich/sql-tools';
let PluginTable = class PluginTable {
    id;
    enabled;
    name;
    version;
    title;
    description;
    author;
    wasmBytes;
    templates;
    sha256hash;
    createdAt;
    updatedAt;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", Object)
], PluginTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], PluginTable.prototype, "enabled", void 0);
__decorate([
    Column({ index: true, unique: true }),
    __metadata("design:type", String)
], PluginTable.prototype, "name", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PluginTable.prototype, "version", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PluginTable.prototype, "title", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PluginTable.prototype, "description", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PluginTable.prototype, "author", void 0);
__decorate([
    Column({ type: 'bytea' }),
    __metadata("design:type", Buffer)
], PluginTable.prototype, "wasmBytes", void 0);
__decorate([
    Column({ type: 'jsonb' }),
    __metadata("design:type", Array)
], PluginTable.prototype, "templates", void 0);
__decorate([
    Column({ type: 'bytea' }),
    __metadata("design:type", Buffer)
], PluginTable.prototype, "sha256hash", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], PluginTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], PluginTable.prototype, "updatedAt", void 0);
PluginTable = __decorate([
    Unique({ columns: ['name', 'version'] }),
    Table('plugin')
], PluginTable);
export { PluginTable };
//# sourceMappingURL=plugin.table.js.map
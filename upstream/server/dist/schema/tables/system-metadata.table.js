var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, PrimaryColumn, Table } from '@immich/sql-tools';
let SystemMetadataTable = class SystemMetadataTable {
    key;
    value;
};
__decorate([
    PrimaryColumn({ type: 'character varying' }),
    __metadata("design:type", String)
], SystemMetadataTable.prototype, "key", void 0);
__decorate([
    Column({ type: 'jsonb' }),
    __metadata("design:type", Object)
], SystemMetadataTable.prototype, "value", void 0);
SystemMetadataTable = __decorate([
    Table('system_metadata')
], SystemMetadataTable);
export { SystemMetadataTable };
//# sourceMappingURL=system-metadata.table.js.map
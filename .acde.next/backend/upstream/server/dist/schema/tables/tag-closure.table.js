var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForeignKeyColumn, Table } from '@immich/sql-tools';
import { TagTable } from "./tag.table.js";
let TagClosureTable = class TagClosureTable {
    id_ancestor;
    id_descendant;
};
__decorate([
    ForeignKeyColumn(() => TagTable, { primary: true, onDelete: 'CASCADE', onUpdate: 'NO ACTION', index: true }),
    __metadata("design:type", String)
], TagClosureTable.prototype, "id_ancestor", void 0);
__decorate([
    ForeignKeyColumn(() => TagTable, { primary: true, onDelete: 'CASCADE', onUpdate: 'NO ACTION', index: true }),
    __metadata("design:type", String)
], TagClosureTable.prototype, "id_descendant", void 0);
TagClosureTable = __decorate([
    Table('tag_closure')
], TagClosureTable);
export { TagClosureTable };
//# sourceMappingURL=tag-closure.table.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterDeleteTrigger, Check, Column, CreateDateColumn, ForeignKeyColumn, Index, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { person_delete_audit, person_delete_shares } from "../functions.js";
import { AssetFaceTable } from "./asset-face.table.js";
import { PersonGroupTable } from "./person-group.table.js";
import { UserTable } from "./user.table.js";
let PersonTable = class PersonTable {
    ownerId;
    personGroupId;
    createdAt;
    updatedAt;
    name;
    thumbnailPath;
    isHidden;
    birthDate;
    faceAssetId;
    isFavorite;
    color;
    updateId;
};
__decorate([
    ForeignKeyColumn(() => UserTable, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        primary: true,
        index: false,
    }),
    __metadata("design:type", String)
], PersonTable.prototype, "ownerId", void 0);
__decorate([
    ForeignKeyColumn(() => PersonGroupTable, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        primary: true,
    }),
    __metadata("design:type", String)
], PersonTable.prototype, "personGroupId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], PersonTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], PersonTable.prototype, "updatedAt", void 0);
__decorate([
    Column({ default: '' }),
    __metadata("design:type", Object)
], PersonTable.prototype, "name", void 0);
__decorate([
    Column({ default: '' }),
    __metadata("design:type", Object)
], PersonTable.prototype, "thumbnailPath", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], PersonTable.prototype, "isHidden", void 0);
__decorate([
    Column({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], PersonTable.prototype, "birthDate", void 0);
__decorate([
    ForeignKeyColumn(() => AssetFaceTable, { onDelete: 'SET NULL', nullable: true }),
    __metadata("design:type", Object)
], PersonTable.prototype, "faceAssetId", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Object)
], PersonTable.prototype, "isFavorite", void 0);
__decorate([
    Column({ type: 'character varying', nullable: true, default: null }),
    __metadata("design:type", Object)
], PersonTable.prototype, "color", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], PersonTable.prototype, "updateId", void 0);
PersonTable = __decorate([
    Table('person'),
    Index({
        name: 'idx_person_name_trigram',
        using: 'gin',
        expression: 'f_unaccent("name") gin_trgm_ops',
    }),
    UpdatedAtTrigger('person_updatedAt'),
    AfterDeleteTrigger({
        scope: 'statement',
        function: person_delete_audit,
        referencingOldTableAs: 'old',
        when: 'pg_trigger_depth() <= 1',
    }),
    AfterDeleteTrigger({
        name: 'person_delete_shares',
        scope: 'statement',
        function: person_delete_shares,
        referencingOldTableAs: 'deleted_rows',
    }),
    Check({ name: 'person_birthDate_chk', expression: `"birthDate" <= CURRENT_DATE` })
], PersonTable);
export { PersonTable };
//# sourceMappingURL=person.table.js.map
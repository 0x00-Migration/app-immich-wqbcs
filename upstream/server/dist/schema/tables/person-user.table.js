var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AfterInsertTrigger, Check, Column, CreateDateColumn, ForeignKeyColumn, ForeignKeyConstraint, PrimaryColumn, Table, UpdateDateColumn, } from '@immich/sql-tools';
import { UpdateIdColumn, UpdatedAtTrigger } from "../../decorators.js";
import { PersonUserRole } from "../../dtos/person.dto.js";
import { person_user_role_enum } from "../enums.js";
import { person_user_after_insert } from "../functions.js";
import { PersonTable } from "./person.table.js";
import { UserTable } from "./user.table.js";
let PersonUserTable = class PersonUserTable {
    personGroupId;
    sharedById;
    sharedWithId;
    role;
    createdAt;
    updatedAt;
    updateId;
};
__decorate([
    PrimaryColumn({ type: 'uuid' }),
    __metadata("design:type", String)
], PersonUserTable.prototype, "personGroupId", void 0);
__decorate([
    PrimaryColumn({ type: 'uuid' }),
    __metadata("design:type", String)
], PersonUserTable.prototype, "sharedById", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        primary: true,
    }),
    __metadata("design:type", String)
], PersonUserTable.prototype, "sharedWithId", void 0);
__decorate([
    Column({ enum: person_user_role_enum }),
    __metadata("design:type", String)
], PersonUserTable.prototype, "role", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], PersonUserTable.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Object)
], PersonUserTable.prototype, "updatedAt", void 0);
__decorate([
    UpdateIdColumn({ index: true }),
    __metadata("design:type", Object)
], PersonUserTable.prototype, "updateId", void 0);
PersonUserTable = __decorate([
    Table('person_user'),
    UpdatedAtTrigger('person_user_updatedAt'),
    AfterInsertTrigger({
        name: 'person_user_after_insert',
        scope: 'statement',
        referencingNewTableAs: 'inserted_rows',
        function: person_user_after_insert,
    }),
    ForeignKeyConstraint({
        columns: ['sharedById', 'personGroupId'],
        referenceColumns: ['ownerId', 'personGroupId'],
        referenceTable: () => PersonTable,
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    }),
    Check({ name: 'person_user_sharedBy_sharedWith_chk', expression: `"sharedById" != "sharedWithId"` })
], PersonUserTable);
export { PersonUserTable };
//# sourceMappingURL=person-user.table.js.map
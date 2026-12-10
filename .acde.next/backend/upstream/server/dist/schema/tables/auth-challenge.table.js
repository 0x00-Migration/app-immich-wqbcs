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
import { AuthChallengeType } from "../../enum.js";
import { UserTable } from "./user.table.js";
let AuthChallengeTable = class AuthChallengeTable {
    id;
    type;
    challenge;
    userId;
    createdAt;
    expiresAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Object)
], AuthChallengeTable.prototype, "id", void 0);
__decorate([
    Column({ type: 'character varying' }),
    __metadata("design:type", String)
], AuthChallengeTable.prototype, "type", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], AuthChallengeTable.prototype, "challenge", void 0);
__decorate([
    ForeignKeyColumn(() => UserTable, { onUpdate: 'CASCADE', onDelete: 'CASCADE', nullable: true }),
    __metadata("design:type", Object)
], AuthChallengeTable.prototype, "userId", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Object)
], AuthChallengeTable.prototype, "createdAt", void 0);
__decorate([
    Column({ type: 'timestamp with time zone' }),
    __metadata("design:type", Object)
], AuthChallengeTable.prototype, "expiresAt", void 0);
AuthChallengeTable = __decorate([
    Table('auth_challenge')
], AuthChallengeTable);
export { AuthChallengeTable };
//# sourceMappingURL=auth-challenge.table.js.map
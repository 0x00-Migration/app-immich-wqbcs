var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable } from '@nestjs/common';
import { InjectKysely } from 'nestjs-kysely';
import { GenerateSql } from "../decorators.js";
let VersionHistoryRepository = class VersionHistoryRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    getAll() {
        return this.db.selectFrom('version_history').selectAll().orderBy('createdAt', 'desc').execute();
    }
    getLatest() {
        return this.db.selectFrom('version_history').selectAll().orderBy('createdAt', 'desc').executeTakeFirst();
    }
    create(version) {
        return this.db.insertInto('version_history').values(version).returningAll().executeTakeFirstOrThrow();
    }
};
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VersionHistoryRepository.prototype, "getAll", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VersionHistoryRepository.prototype, "getLatest", null);
VersionHistoryRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], VersionHistoryRepository);
export { VersionHistoryRepository };
//# sourceMappingURL=version-history.repository.js.map
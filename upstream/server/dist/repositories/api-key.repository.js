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
import { jsonObjectFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { asUuid } from "../utils/database.js";
let ApiKeyRepository = class ApiKeyRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    create(dto) {
        return this.db.insertInto('api_key').values(dto).returning(columns.apiKey).executeTakeFirstOrThrow();
    }
    async update(userId, id, dto) {
        return this.db
            .updateTable('api_key')
            .set(dto)
            .where('api_key.userId', '=', userId)
            .where('id', '=', asUuid(id))
            .returning(columns.apiKey)
            .executeTakeFirstOrThrow();
    }
    async delete(userId, id) {
        await this.db.deleteFrom('api_key').where('userId', '=', userId).where('id', '=', asUuid(id)).execute();
    }
    getKey(hashedToken) {
        return this.db
            .selectFrom('api_key')
            .select((eb) => [
            ...columns.authApiKey,
            jsonObjectFrom(eb
                .selectFrom('user')
                .select(columns.authUser)
                .whereRef('user.id', '=', 'api_key.userId')
                .where('user.deletedAt', 'is', null)).as('user'),
        ])
            .where('api_key.key', '=', hashedToken)
            .executeTakeFirst();
    }
    getById(userId, id) {
        return this.db
            .selectFrom('api_key')
            .select(columns.apiKey)
            .where('id', '=', asUuid(id))
            .where('userId', '=', userId)
            .executeTakeFirst();
    }
    getByUserId(userId) {
        return this.db
            .selectFrom('api_key')
            .select(columns.apiKey)
            .where('userId', '=', userId)
            .orderBy('createdAt', 'desc')
            .execute();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.STRING] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Buffer]),
    __metadata("design:returntype", void 0)
], ApiKeyRepository.prototype, "getKey", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ApiKeyRepository.prototype, "getById", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ApiKeyRepository.prototype, "getByUserId", null);
ApiKeyRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], ApiKeyRepository);
export { ApiKeyRepository };
//# sourceMappingURL=api-key.repository.js.map
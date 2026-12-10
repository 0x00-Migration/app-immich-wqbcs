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
import { DummyValue, GenerateSql } from "../decorators.js";
import { AuthChallengeType } from "../enum.js";
let AuthChallengeRepository = class AuthChallengeRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    create(dto) {
        return this.db.insertInto('auth_challenge').values(dto).executeTakeFirstOrThrow();
    }
    consume({ type, challenge }) {
        return this.db
            .deleteFrom('auth_challenge')
            .where('challenge', '=', challenge)
            .where('type', '=', type)
            .where('expiresAt', '>', new Date())
            .returning(['id', 'userId'])
            .executeTakeFirst();
    }
    async deleteExpired() {
        const result = await this.db.deleteFrom('auth_challenge').where('expiresAt', '<=', new Date()).executeTakeFirst();
        return Number(result.numDeletedRows);
    }
};
__decorate([
    GenerateSql({ params: [{ type: AuthChallengeType.PasskeyRegistration, challenge: DummyValue.STRING }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthChallengeRepository.prototype, "consume", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthChallengeRepository.prototype, "deleteExpired", null);
AuthChallengeRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], AuthChallengeRepository);
export { AuthChallengeRepository };
//# sourceMappingURL=auth-challenge.repository.js.map
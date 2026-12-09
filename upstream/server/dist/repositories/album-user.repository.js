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
import { AlbumUserRole } from "../enum.js";
let AlbumUserRepository = class AlbumUserRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    create(albumUser) {
        return this.db
            .insertInto('album_user')
            .values(albumUser)
            .returning(['userId', 'albumId', 'role'])
            .executeTakeFirstOrThrow();
    }
    async update({ userId, albumId }, dto) {
        await this.db
            .updateTable('album_user')
            .set(dto)
            .where('userId', '=', userId)
            .where('albumId', '=', albumId)
            .execute();
    }
    async delete({ userId, albumId }) {
        await this.db.deleteFrom('album_user').where('userId', '=', userId).where('albumId', '=', albumId).execute();
    }
};
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, albumId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AlbumUserRepository.prototype, "create", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, albumId: DummyValue.UUID }, { role: AlbumUserRole.Viewer }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AlbumUserRepository.prototype, "update", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, albumId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AlbumUserRepository.prototype, "delete", null);
AlbumUserRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], AlbumUserRepository);
export { AlbumUserRepository };
//# sourceMappingURL=album-user.repository.js.map
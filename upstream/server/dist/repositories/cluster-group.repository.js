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
import { sql } from 'kysely';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
let ClusterGroupRepository = class ClusterGroupRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    create() {
        return this.db.insertInto('cluster_group').defaultValues().returningAll().executeTakeFirstOrThrow();
    }
    async hasOtherMembers({ clusterGroupId, userId }) {
        const member = await this.db
            .selectFrom('user')
            .select('user.id')
            .where('user.clusterGroupId', '=', clusterGroupId)
            .where('user.id', '!=', userId)
            .where('user.deletedAt', 'is', null)
            .executeTakeFirst();
        return !!member;
    }
    createRequest(request) {
        return this.db
            .insertInto('cluster_group_request')
            .values(request)
            .onConflict((oc) => oc.columns(['clusterGroupId', 'userId']).doUpdateSet({ clusterGroupId: request.clusterGroupId }))
            .returningAll()
            .returning(sql `(xmax = 0)`.as('isInserted'))
            .executeTakeFirst();
    }
    getRequest(id) {
        return this.db
            .selectFrom('cluster_group_request')
            .selectAll('cluster_group_request')
            .where('cluster_group_request.id', '=', id)
            .executeTakeFirst();
    }
    searchRequests({ userId, clusterGroupId } = {}) {
        return this.db
            .selectFrom('cluster_group_request')
            .selectAll('cluster_group_request')
            .$if(!!userId, (qb) => qb.where('cluster_group_request.userId', '=', userId))
            .$if(!!clusterGroupId, (qb) => qb.where('cluster_group_request.clusterGroupId', '=', clusterGroupId))
            .orderBy('cluster_group_request.createdAt', 'asc')
            .execute();
    }
    getUsers({ clusterGroupId, userId }) {
        return this.db
            .selectFrom('user')
            .select(columns.user)
            .where('user.clusterGroupId', '=', clusterGroupId)
            .where('user.deletedAt', 'is', null)
            .orderBy((eb) => eb('user.id', '=', userId), 'desc')
            .orderBy('user.name', 'asc')
            .execute();
    }
    async deleteRequest(id) {
        await this.db.deleteFrom('cluster_group_request').where('cluster_group_request.id', '=', id).execute();
    }
};
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ClusterGroupRepository.prototype, "create", null);
__decorate([
    GenerateSql({ params: [{ clusterGroupId: DummyValue.UUID, userId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClusterGroupRepository.prototype, "hasOtherMembers", null);
__decorate([
    GenerateSql({ params: [{ clusterGroupId: DummyValue.UUID, userId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClusterGroupRepository.prototype, "createRequest", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ClusterGroupRepository.prototype, "getRequest", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, clusterGroupId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClusterGroupRepository.prototype, "searchRequests", null);
__decorate([
    GenerateSql({ params: [{ clusterGroupId: DummyValue.UUID, userId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClusterGroupRepository.prototype, "getUsers", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClusterGroupRepository.prototype, "deleteRequest", null);
ClusterGroupRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], ClusterGroupRepository);
export { ClusterGroupRepository };
//# sourceMappingURL=cluster-group.repository.js.map
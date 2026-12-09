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
import { Kysely, sql } from 'kysely';
import { jsonObjectFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { PersonUserRole, PersonUsersDeleteDto, PersonUsersSearchDto } from "../dtos/person.dto.js";
import { SharingDirection } from "../enum.js";
let PersonUserRepository = class PersonUserRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    searchPeopleUsers(ownerId, dto) {
        return this.db
            .selectFrom('person_user')
            .select([
            'person_user.personGroupId as personId',
            'person_user.sharedById',
            'person_user.sharedWithId',
            'person_user.role',
        ])
            .select((eb) => [
            jsonObjectFrom(eb.selectFrom('user').select(columns.userPrefix).whereRef('user.id', '=', 'person_user.sharedById'))
                .$notNull()
                .as('sharedBy'),
            jsonObjectFrom(eb.selectFrom('user').select(columns.userPrefix).whereRef('user.id', '=', 'person_user.sharedWithId'))
                .$notNull()
                .as('sharedWith'),
        ])
            .$if(!!dto.personId, (qb) => qb.where('person_user.personGroupId', '=', dto.personId))
            .$if(!!dto.sharedWithId, (qb) => qb.where('person_user.sharedWithId', '=', dto.sharedWithId))
            .$if(!!dto.sharedById, (qb) => qb.where('person_user.sharedById', '=', dto.sharedById))
            .$if(!!dto.role, (qb) => qb.where('person_user.role', '=', dto.role))
            .$if(dto.direction === undefined, (qb) => qb.where((eb) => eb.or([eb('person_user.sharedById', '=', ownerId), eb('person_user.sharedWithId', '=', ownerId)])))
            .$if(dto.direction !== undefined, (qb) => qb.where(dto.direction === SharingDirection.SharedBy ? 'person_user.sharedById' : 'person_user.sharedWithId', '=', ownerId))
            .execute();
    }
    createAll(dto) {
        if (dto.length === 0) {
            return [];
        }
        return this.db
            .insertInto('person_user')
            .values(dto)
            .onConflict((oc) => oc
            .columns(['personGroupId', 'sharedById', 'sharedWithId'])
            .doUpdateSet((eb) => ({ role: eb.ref('excluded.role') })))
            .returningAll()
            .execute();
    }
    createAllForOwner({ ownerId, sharedWithIds, role }) {
        if (sharedWithIds.length === 0) {
            return [];
        }
        const shared = sql `(
      select
        unnest(${sharedWithIds}::uuid[]) as "sharedWithId"
    )`.as('shared');
        return this.db
            .insertInto('person_user')
            .columns(['personGroupId', 'sharedById', 'sharedWithId', 'role'])
            .expression((eb) => eb
            .selectFrom('person')
            .crossJoin(shared)
            .select(({ ref }) => [
            ref('person.personGroupId').as('personGroupId'),
            ref('person.ownerId').as('sharedById'),
            ref('shared.sharedWithId').as('sharedWithId'),
            sql `${role}::person_user_role_enum`.as('role'),
        ])
            .where('person.ownerId', '=', ownerId))
            .onConflict((oc) => oc
            .columns(['personGroupId', 'sharedById', 'sharedWithId'])
            .doUpdateSet((eb) => ({ role: eb.ref('excluded.role') })))
            .returningAll()
            .execute();
    }
    async deleteAll(sharedById, dto) {
        if (dto.length === 0) {
            return;
        }
        const personGroupIds = dto.map(({ personId }) => personId);
        const sharedWithIds = dto.map(({ sharedWithId }) => sharedWithId);
        const people = sql `(
      select
        unnest(${personGroupIds}::uuid[]) as "personGroupId",
        unnest(${sharedWithIds}::uuid[]) as "sharedWithId"
    )`.as('people');
        await this.db
            .deleteFrom('person_user')
            .where(({ exists, selectFrom }) => exists(selectFrom(people)
            .whereRef('people.personGroupId', '=', 'person_user.personGroupId')
            .whereRef('people.sharedWithId', '=', 'person_user.sharedWithId')
            .selectAll()))
            .where('person_user.sharedById', '=', sharedById)
            .execute();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID, {}] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, PersonUsersSearchDto]),
    __metadata("design:returntype", void 0)
], PersonUserRepository.prototype, "searchPeopleUsers", null);
__decorate([
    GenerateSql({
        params: [
            {
                personGroupId: DummyValue.UUID,
                sharedById: DummyValue.UUID,
                sharedWithId: DummyValue.UUID,
                role: PersonUserRole.Admin,
            },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", void 0)
], PersonUserRepository.prototype, "createAll", null);
__decorate([
    GenerateSql({ params: [{ ownerId: DummyValue.UUID, sharedWithIds: [DummyValue.UUID], role: PersonUserRole.Admin }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonUserRepository.prototype, "createAllForOwner", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, [{ personId: DummyValue.UUID, sharedWithId: DummyValue.UUID }]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, PersonUsersDeleteDto]),
    __metadata("design:returntype", Promise)
], PersonUserRepository.prototype, "deleteAll", null);
PersonUserRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Kysely])
], PersonUserRepository);
export { PersonUserRepository };
//# sourceMappingURL=person-user.repository.js.map
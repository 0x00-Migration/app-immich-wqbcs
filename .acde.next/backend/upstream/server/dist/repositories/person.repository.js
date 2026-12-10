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
import { expressionBuilder, sql, } from 'kysely';
import { jsonArrayFrom, jsonObjectFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { Chunked, ChunkedArray, DummyValue, GenerateSql } from "../decorators.js";
import { PersonUserRole } from "../dtos/person.dto.js";
import { AssetFileType, AssetVisibility, SourceType, UserMetadataKey } from "../enum.js";
import { anyUuid, dummy, inSharedAlbum, removeUndefinedKeys, withFilePath } from "../utils/database.js";
import { isLeapDayObserved } from "../utils/date.js";
import { paginationHelper } from "../utils/pagination.js";
const withSharing = (userId) => (eb) => [
    jsonArrayFrom(eb
        .selectFrom('person as other')
        .innerJoin('person_user', (join) => join
        .onRef('person_user.personGroupId', '=', 'other.personGroupId')
        .onRef('person_user.sharedById', '=', 'other.ownerId')
        .on('person_user.sharedWithId', '=', userId))
        .select(['person_user.sharedById', 'person_user.role', 'other.name', 'other.birthDate'])
        .whereRef('other.personGroupId', '=', 'person.personGroupId')).as('otherPeople'),
    jsonArrayFrom(eb
        .selectFrom('person_user')
        .innerJoin('user', (join) => join.onRef('user.id', '=', 'person_user.sharedById').on('user.deletedAt', 'is', null))
        .select(columns.user)
        .select('person_user.role')
        .whereRef('person_user.personGroupId', '=', 'person.personGroupId')
        .where('person_user.sharedWithId', '=', userId)
        .orderBy('user.name'))
        .$castTo()
        .as('sharedBy'),
    jsonArrayFrom(eb
        .selectFrom('person_user')
        .innerJoin('user', (join) => join.onRef('user.id', '=', 'person_user.sharedWithId').on('user.deletedAt', 'is', null))
        .select(columns.user)
        .select('person_user.role')
        .whereRef('person_user.personGroupId', '=', 'person.personGroupId')
        .where('person_user.sharedById', '=', userId)
        .orderBy('user.name'))
        .$castTo()
        .as('sharedWith'),
];
const unaccentWithThreshold = (name) => sql `(select f_unaccent(${name}) where set_config('pg_trgm.word_similarity_threshold', '0.5', true) is not null)`;
const { fn, lit, selectFrom } = expressionBuilder();
const minimumFaces = (userId) => fn.coalesce(selectFrom('user_metadata')
    .select((eb) => eb.cast(sql `value -> 'people' ->> 'minimumFaces'`, 'integer').as('value'))
    .where('userId', '=', userId)
    .where('key', '=', sql.lit(UserMetadataKey.Preferences)), lit(3));
const visibleFaces = selectFrom('asset_face')
    .where('asset_face.deletedAt', 'is', null)
    .where('asset_face.isVisible', 'is', true)
    .where('asset_face.assetVisibility', '=', sql.lit(AssetVisibility.Timeline))
    .where('asset_face.assetDeletedAt', 'is', null);
const withPerson = ({ viewingUserId }) => {
    return (eb) => jsonObjectFrom(eb
        .selectFrom('person')
        .selectAll('person')
        .select(withSharing(viewingUserId))
        .whereRef('person.personGroupId', '=', 'asset_face.personGroupId')
        .where('person.ownerId', '=', viewingUserId)).as('person');
};
const withFaceSearch = (eb) => {
    return jsonObjectFrom(eb.selectFrom('face_search').selectAll('face_search').whereRef('face_search.faceId', '=', 'asset_face.id')).as('faceSearch');
};
let PersonRepository = class PersonRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async reassignFaces({ oldPersonGroupId, faceIds, ownerId, newPersonGroupId }) {
        const result = await this.db
            .updateTable('asset_face')
            .from('asset')
            .whereRef('asset_face.assetId', '=', 'asset.id')
            .set({ personGroupId: newPersonGroupId })
            .$if(!!oldPersonGroupId, (qb) => qb.where('asset_face.personGroupId', '=', oldPersonGroupId))
            .$if(!!faceIds, (qb) => qb.where('asset_face.id', 'in', faceIds))
            .$if(!!ownerId, (qb) => qb.where('asset.ownerId', '=', ownerId))
            .executeTakeFirst();
        return Number(result.numUpdatedRows ?? 0);
    }
    updateGroupId({ oldPersonGroupId, ownerId, newPersonGroupId }) {
        return this.db.transaction().execute(async (trx) => {
            await trx
                .updateTable('asset_face')
                .from('asset')
                .whereRef('asset_face.assetId', '=', 'asset.id')
                .set({ personGroupId: newPersonGroupId })
                .where('asset_face.personGroupId', '=', oldPersonGroupId)
                .where('asset.ownerId', '=', ownerId)
                .executeTakeFirst();
            return trx
                .updateTable('person')
                .set({ personGroupId: newPersonGroupId })
                .where('person.personGroupId', '=', oldPersonGroupId)
                .where('person.ownerId', '=', ownerId)
                .returningAll()
                .executeTakeFirstOrThrow();
        });
    }
    async unassignFaces({ sourceType, clusterGroupId }) {
        await this.db
            .updateTable('asset_face')
            .set({ personGroupId: null })
            .from('asset')
            .whereRef('asset_face.assetId', '=', 'asset.id')
            .where('asset_face.sourceType', '=', sourceType)
            .$if(!!clusterGroupId, (qb) => qb.innerJoin('user', 'user.id', 'asset.ownerId').where('user.clusterGroupId', '=', clusterGroupId))
            .execute();
    }
    async delete(personGroupIds, ownerId) {
        if (personGroupIds.length === 0) {
            return [];
        }
        return this.db
            .deleteFrom('person')
            .$if(!!ownerId, (qb) => qb.where('ownerId', '=', ownerId))
            .where('person.personGroupId', 'in', personGroupIds)
            .returning(['personGroupId', 'ownerId', 'thumbnailPath'])
            .execute();
    }
    async deleteGroups(ids) {
        if (ids.length === 0) {
            return;
        }
        await this.db.deleteFrom('person_group').where('person_group.id', 'in', ids).execute();
    }
    async deleteEmptyGroups() {
        const result = await this.db
            .deleteFrom('person_group')
            .where(({ not, exists, selectFrom }) => not(exists(selectFrom('person')
            .whereRef('person.personGroupId', '=', 'person_group.id')
            .select('person.personGroupId'))))
            .executeTakeFirst();
        return Number(result.numDeletedRows);
    }
    async deleteOrphanedClusterGroups() {
        const result = await this.db
            .deleteFrom('cluster_group')
            .where(({ not, exists, selectFrom }) => not(exists(selectFrom('user').whereRef('user.clusterGroupId', '=', 'cluster_group.id').select('user.id'))))
            .executeTakeFirst();
        return Number(result.numDeletedRows);
    }
    async deleteFaces({ sourceType }) {
        await this.db.deleteFrom('asset_face').where('asset_face.sourceType', '=', sourceType).execute();
    }
    getAllFaces(options = {}) {
        return this.db
            .selectFrom('asset_face')
            .selectAll('asset_face')
            .$if(options.personGroupId === null, (qb) => qb.where('asset_face.personGroupId', 'is', null))
            .$if(!!options.personGroupId, (qb) => qb.where('asset_face.personGroupId', '=', options.personGroupId))
            .$if(!!options.sourceType, (qb) => qb.where('asset_face.sourceType', '=', options.sourceType))
            .$if(!!options.assetId, (qb) => qb.where('asset_face.assetId', '=', options.assetId))
            .$if(!!options.clusterGroupId, (qb) => qb
            .innerJoin('asset', 'asset.id', 'asset_face.assetId')
            .innerJoin('user', 'user.id', 'asset.ownerId')
            .where('user.clusterGroupId', '=', options.clusterGroupId))
            .where('asset_face.deletedAt', 'is', null)
            .where('asset_face.isVisible', 'is', true)
            .stream();
    }
    getAll(options = {}) {
        return this.db
            .selectFrom('person')
            .selectAll('person')
            .$if(!!options.ownerId, (qb) => qb.where('person.ownerId', '=', options.ownerId))
            .$if(options.thumbnailPath !== undefined, (qb) => qb.where('person.thumbnailPath', '=', options.thumbnailPath))
            .$if(options.faceAssetId === null, (qb) => qb.where('person.faceAssetId', 'is', null))
            .$if(!!options.faceAssetId, (qb) => qb.where('person.faceAssetId', '=', options.faceAssetId))
            .$if(options.isHidden !== undefined, (qb) => qb.where('person.isHidden', '=', options.isHidden))
            .stream();
    }
    async forBirthdayMemories(ownerId, { year, month, day }) {
        const isLeapDayBirthday = isLeapDayObserved({ year, month, day });
        const people = await this.db
            .selectFrom('person')
            .select(['person.personGroupId', 'person.name'])
            .select(sql `date_part('year', person."birthDate")::int`.as('birthYear'))
            .select(sql `date_part('month', person."birthDate")::int`.as('birthMonth'))
            .select(sql `date_part('day', person."birthDate")::int`.as('birthDay'))
            .where('person.ownerId', '=', ownerId)
            .where('person.isHidden', '=', false)
            .where('person.name', '!=', '')
            .where('person.birthDate', 'is not', null)
            .where((eb) => {
            const bornOn = (month, day) => eb.and([
                eb(sql `date_part('month', person."birthDate")::int`, '=', month),
                eb(sql `date_part('day', person."birthDate")::int`, '=', day),
            ]);
            return isLeapDayBirthday ? eb.or([bornOn(month, day), bornOn(2, 29)]) : bornOn(month, day);
        })
            .where(sql `date_part('year', person."birthDate")::int`, '<', year)
            .execute();
        return people.map(({ personGroupId, name, birthYear, birthMonth, birthDay }) => ({
            personGroupId,
            name,
            birthDate: { year: birthYear, month: birthMonth, day: birthDay },
        }));
    }
    getFileSamples() {
        return this.db
            .selectFrom('person')
            .select(['ownerId', 'personGroupId', 'thumbnailPath'])
            .where('thumbnailPath', '!=', sql.lit(''))
            .limit(sql.lit(3))
            .execute();
    }
    async getAllForUser(pagination, userId, options) {
        const ownerIds = anyUuid([userId, ...options.partnerIds]);
        const groupFaces = visibleFaces
            .select('asset_face.personGroupId')
            .where('asset_face.personGroupId', 'in', (eb) => eb.selectFrom('person').select('person.personGroupId').where('person.ownerId', '=', userId));
        const { people, total, hidden } = await this.db
            .with('faces', (db) => db
            .selectFrom(groupFaces
            .where('asset_face.ownerId', '=', ownerIds)
            .unionAll(groupFaces
            .where((eb) => eb.not(eb('asset_face.ownerId', '=', ownerIds)))
            .where(inSharedAlbum(userId, 'asset_face.assetId')))
            .as('visible'))
            .select('visible.personGroupId')
            .select((eb) => eb.fn.countAll().as('faceCount'))
            .groupBy('visible.personGroupId'))
            .with('people', (db) => db
            .selectFrom('person')
            .innerJoin('faces', 'faces.personGroupId', 'person.personGroupId')
            .selectAll('person')
            .select('faces.faceCount')
            .where('person.ownerId', '=', userId)
            .where((eb) => eb.or([eb('person.name', '!=', ''), eb('faces.faceCount', '>=', minimumFaces(userId))]))
            .$if(!!options.sharedById || !!options.sharedWithId, (qb) => qb.where((eb) => eb.exists(eb
            .selectFrom('person_user')
            .whereRef('person_user.personGroupId', '=', 'person.personGroupId')
            .where((eb) => eb.or([eb('person_user.sharedById', '=', userId), eb('person_user.sharedWithId', '=', userId)]))
            .$if(!!options.sharedById, (qb) => qb.where('person_user.sharedById', '=', options.sharedById))
            .$if(!!options.sharedWithId, (qb) => qb.where('person_user.sharedWithId', '=', options.sharedWithId)))))
            .$if(options.isFavorite !== undefined, (qb) => qb.where('person.isFavorite', '=', options.isFavorite))
            .$if(options.isHidden !== undefined, (qb) => qb.where('person.isHidden', '=', options.isHidden))
            .$if(options.name !== undefined, (qb) => qb.where(sql `f_unaccent("person"."name") %> ${unaccentWithThreshold(options.name)}`)))
            .with('page', (db) => db
            .selectFrom('people')
            .selectAll('people')
            .$if(!options.withHidden && options.isHidden === undefined, (qb) => qb.where('people.isHidden', '=', false))
            .orderBy('people.isHidden', 'asc')
            .orderBy('people.isFavorite', 'desc')
            .$if(!!options.closestPersonId || !!options.closestFaceAssetId, (qb) => qb.orderBy((eb) => {
            const embedding = eb.selectFrom('face_search').select('face_search.embedding');
            return eb(embedding.whereRef('face_search.faceId', '=', 'people.faceAssetId'), '<=>', options.closestPersonId
                ? embedding
                    .innerJoin('person as closest', 'closest.faceAssetId', 'face_search.faceId')
                    .where('closest.ownerId', '=', userId)
                    .where('closest.personGroupId', '=', options.closestPersonId)
                : embedding.where('face_search.faceId', '=', options.closestFaceAssetId));
        }))
            .orderBy((eb) => eb('people.name', '=', sql.lit('')))
            .orderBy('people.faceCount', 'desc')
            .orderBy('people.name')
            .orderBy('people.createdAt')
            .orderBy('people.personGroupId')
            .offset(pagination.skip ?? 0)
            .limit(pagination.take + 1))
            .selectFrom((eb) => eb
            .selectFrom('people')
            .select((eb) => [
            eb.fn.countAll().as('total'),
            eb.fn.countAll().filterWhere('people.isHidden', '=', true).as('hidden'),
        ])
            .as('counts'))
            .select(['counts.total', 'counts.hidden'])
            .select((eb) => jsonArrayFrom(eb.selectFrom('page as person').selectAll('person').select(withSharing(userId))).as('people'))
            .executeTakeFirstOrThrow();
        return { ...paginationHelper(people, pagination.take), total, hidden };
    }
    getAllWithoutFaces() {
        return this.db
            .selectFrom('person')
            .selectAll('person')
            .leftJoin('asset_face', 'asset_face.personGroupId', 'person.personGroupId')
            .where('asset_face.deletedAt', 'is', null)
            .where((eb) => eb.or([eb('asset_face.isVisible', 'is', null), eb('asset_face.isVisible', '=', true)]))
            .having((eb) => eb.fn.count('asset_face.assetId'), '=', 0)
            .groupBy(['person.ownerId', 'person.personGroupId'])
            .execute();
    }
    getFaces(assetId, options) {
        const { viewingUserId, isVisible } = options;
        return this.db
            .selectFrom('asset_face')
            .selectAll('asset_face')
            .select(withPerson({ viewingUserId }))
            .where('asset_face.assetId', '=', assetId)
            .where('asset_face.deletedAt', 'is', null)
            .$if(isVisible !== undefined, (qb) => qb.where('asset_face.isVisible', '=', isVisible))
            .orderBy('asset_face.boundingBoxX1', 'asc')
            .execute();
    }
    getFaceById(id, { viewingUserId }) {
        return this.db
            .selectFrom('asset_face')
            .selectAll('asset_face')
            .select(withPerson({ viewingUserId }))
            .where('asset_face.id', '=', id)
            .where('asset_face.deletedAt', 'is', null)
            .executeTakeFirstOrThrow();
    }
    getFaceForFacialRecognitionJob(id) {
        return this.db
            .selectFrom('asset_face')
            .select(['asset_face.id', 'asset_face.personGroupId', 'asset_face.sourceType'])
            .select((eb) => jsonObjectFrom(eb
            .selectFrom('asset')
            .innerJoin('user', 'user.id', 'asset.ownerId')
            .select(['asset.ownerId', 'asset.visibility', 'asset.fileCreatedAt', 'user.clusterGroupId'])
            .whereRef('asset.id', '=', 'asset_face.assetId')).as('asset'))
            .select(withFaceSearch)
            .where('asset_face.id', '=', id)
            .where('asset_face.deletedAt', 'is', null)
            .executeTakeFirst();
    }
    getDataForThumbnailGenerationJob({ ownerId, personGroupId }) {
        return this.db
            .selectFrom('person')
            .innerJoin('asset_face', 'asset_face.id', 'person.faceAssetId')
            .innerJoin('asset', 'asset_face.assetId', 'asset.id')
            .leftJoin('asset_exif', 'asset_exif.assetId', 'asset.id')
            .select([
            'person.ownerId',
            'asset_face.boundingBoxX1 as x1',
            'asset_face.boundingBoxY1 as y1',
            'asset_face.boundingBoxX2 as x2',
            'asset_face.boundingBoxY2 as y2',
            'asset_face.imageWidth as oldWidth',
            'asset_face.imageHeight as oldHeight',
            'asset.type',
            'asset.originalPath',
            'asset_exif.orientation as exifOrientation',
        ])
            .select((eb) => withFilePath(eb, AssetFileType.Preview).as('previewPath'))
            .where('person.ownerId', '=', ownerId)
            .where('person.personGroupId', '=', personGroupId)
            .where('asset_face.deletedAt', 'is', null)
            .executeTakeFirst();
    }
    async reassignFace(assetFaceId, newPersonGroupId) {
        const result = await this.db
            .updateTable('asset_face')
            .set({ personGroupId: newPersonGroupId })
            .where('asset_face.id', '=', assetFaceId)
            .executeTakeFirst();
        return Number(result.numChangedRows ?? 0);
    }
    getByGroupId({ ownerId, personGroupId }) {
        return this.db
            .selectFrom('person')
            .selectAll('person')
            .select(withSharing(ownerId))
            .where('person.personGroupId', '=', personGroupId)
            .where('person.ownerId', '=', ownerId)
            .executeTakeFirst();
    }
    getForThumbnail({ ownerId, personGroupId }) {
        return this.db
            .selectFrom('person_group')
            .select(({ selectFrom }) => [
            selectFrom('person')
                .select('person.thumbnailPath')
                .whereRef('person.personGroupId', '=', 'person_group.id')
                .where('person.ownerId', '=', ownerId)
                .as('thumbnailPath'),
            selectFrom('person')
                .innerJoin('person_user', (join) => join
                .onRef('person_user.personGroupId', '=', 'person.personGroupId')
                .onRef('person_user.sharedById', '=', 'person.ownerId')
                .on('person_user.sharedWithId', '=', ownerId))
                .select('person.thumbnailPath')
                .whereRef('person.personGroupId', '=', 'person_group.id')
                .where('person.thumbnailPath', '!=', '')
                .limit(1)
                .as('sharedThumbnailPath'),
        ])
            .where('person_group.id', '=', personGroupId)
            .executeTakeFirst();
    }
    getByName(userId, personName, { withHidden }) {
        return this.db
            .selectFrom('person')
            .selectAll('person')
            .select(withSharing(userId))
            .where('person.ownerId', '=', userId)
            .where(sql `f_unaccent("person"."name") %> ${unaccentWithThreshold(personName)}`)
            .orderBy(sql `f_unaccent("person"."name") <->>> f_unaccent(${personName})`)
            .limit(100)
            .$if(!withHidden, (qb) => qb.where('person.isHidden', '=', false))
            .execute();
    }
    getDistinctNames(userId, { withHidden }) {
        return this.db
            .selectFrom('person')
            .select(['person.personGroupId', 'person.name'])
            .distinctOn((eb) => eb.fn('lower', ['person.name']))
            .where((eb) => eb.and([eb('person.ownerId', '=', userId), eb('person.name', '!=', '')]))
            .$if(!withHidden, (qb) => qb.where('person.isHidden', '=', false))
            .execute();
    }
    getStatistics(personGroupId, { ownerId, partnerIds }) {
        const ownerIds = anyUuid([ownerId, ...partnerIds]);
        const groupFaces = visibleFaces.select('asset_face.assetId').where('asset_face.personGroupId', '=', personGroupId);
        return this.db
            .selectFrom(groupFaces
            .where('asset_face.ownerId', '=', ownerIds)
            .unionAll(groupFaces
            .where((eb) => eb.not(eb('asset_face.ownerId', '=', ownerIds)))
            .where(inSharedAlbum(ownerId, 'asset_face.assetId')))
            .as('visible'))
            .select((eb) => eb.fn.count('visible.assetId').distinct().as('assets'))
            .executeTakeFirstOrThrow();
    }
    create(person) {
        return this.db
            .insertInto('person')
            .values(person)
            .returningAll()
            .returning(withSharing(person.ownerId))
            .executeTakeFirstOrThrow();
    }
    async createAll(people) {
        if (people.length === 0) {
            return [];
        }
        return this.db.insertInto('person').values(people).returningAll().execute();
    }
    createGroup(ownerId) {
        return this.db
            .insertInto('person_group')
            .columns(['clusterGroupId'])
            .expression((eb) => eb.selectFrom('user').select('user.clusterGroupId').where('user.id', '=', ownerId))
            .returningAll()
            .executeTakeFirstOrThrow();
    }
    async reassignCluster({ userId, newClusterId }) {
        await this.db.transaction().execute(async (trx) => {
            await trx
                .updateTable('person_group')
                .set({ clusterGroupId: newClusterId })
                .where('person_group.id', 'in', (eb) => eb.selectFrom('person').select('person.personGroupId').where('person.ownerId', '=', userId))
                .where(({ not, exists, selectFrom }) => not(exists(selectFrom('person')
                .select('person.personGroupId')
                .whereRef('person.personGroupId', '=', 'person_group.id')
                .where('person.ownerId', '!=', userId))))
                .execute();
            const mapping = await trx
                .with('shared', (db) => db
                .selectFrom('person')
                .select('person.personGroupId as oldId')
                .distinct()
                .where('person.ownerId', '=', userId)
                .where(({ exists, selectFrom }) => exists(selectFrom('person as other')
                .select('other.personGroupId')
                .whereRef('other.personGroupId', '=', 'person.personGroupId')
                .where('other.ownerId', '!=', userId))))
                .with((cte) => cte('mapping').materialized(), (db) => db.selectFrom('shared').select(['shared.oldId', sql `uuid_generate_v4()`.as('newId')]))
                .with('created', (db) => db
                .insertInto('person_group')
                .columns(['id', 'clusterGroupId'])
                .expression((eb) => eb.selectFrom('mapping').select(['mapping.newId', sql.val(newClusterId).as('clusterGroupId')])))
                .selectFrom('mapping')
                .select(['mapping.oldId', 'mapping.newId'])
                .execute();
            if (mapping.length === 0) {
                return;
            }
            const oldIds = mapping.map(({ oldId }) => oldId);
            const newIds = mapping.map(({ newId }) => newId);
            const remapped = sql `(select unnest(${`{${oldIds}}`}::uuid[]) as "oldId", unnest(${`{${newIds}}`}::uuid[]) as "newId")`.as('mapping');
            await trx
                .updateTable('person')
                .from(remapped)
                .set((eb) => ({ personGroupId: eb.ref('mapping.newId') }))
                .whereRef('person.personGroupId', '=', 'mapping.oldId')
                .where('person.ownerId', '=', userId)
                .execute();
            await trx
                .updateTable('asset_face')
                .from(remapped)
                .set((eb) => ({ personGroupId: eb.ref('mapping.newId') }))
                .whereRef('asset_face.personGroupId', '=', 'mapping.oldId')
                .where(({ exists, selectFrom }) => exists(selectFrom('asset')
                .select('asset.id')
                .whereRef('asset.id', '=', 'asset_face.assetId')
                .where('asset.ownerId', '=', userId)))
                .execute();
        });
    }
    async createGroups(personGroups) {
        if (personGroups.length === 0) {
            return [];
        }
        return this.db.insertInto('person_group').values(personGroups).returningAll().execute();
    }
    async refreshFaces(facesToAdd, faceIdsToRemove, embeddingsToAdd) {
        let query = this.db;
        if (facesToAdd.length > 0) {
            query = query.with('added', (db) => db.insertInto('asset_face').values(facesToAdd).returning('id'));
        }
        if (faceIdsToRemove.length > 0) {
            query = query.with('removed', (db) => db
                .deleteFrom('asset_face')
                .where('asset_face.id', '=', (eb) => eb.fn.any(eb.val(faceIdsToRemove)))
                .$if(facesToAdd.length > 0, (qb) => qb.where(sql `exists (select from added)`)));
        }
        if (embeddingsToAdd?.length) {
            query = query.with('added_embeddings', (db) => db.insertInto('face_search').values(embeddingsToAdd));
        }
        await query.selectFrom(dummy).execute();
    }
    async update(person) {
        return this.db
            .updateTable('person')
            .set(person)
            .where('person.ownerId', '=', person.ownerId)
            .where('person.personGroupId', '=', person.personGroupId)
            .returningAll()
            .returning(withSharing(person.ownerId))
            .executeTakeFirstOrThrow();
    }
    async updateForWritableOwners({ userId, personGroupId }, person) {
        await this.db
            .updateTable('person')
            .set(person)
            .where('person.personGroupId', '=', personGroupId)
            .where('person.ownerId', 'in', (eb) => eb
            .selectFrom('person_user')
            .select('person_user.sharedById')
            .where('person_user.personGroupId', '=', personGroupId)
            .where('person_user.sharedWithId', '=', userId)
            .where('person_user.role', 'in', [PersonUserRole.Write, PersonUserRole.Admin]))
            .execute();
    }
    async updateAll(people) {
        if (people.length === 0) {
            return;
        }
        await this.db
            .insertInto('person')
            .values(people)
            .onConflict((oc) => oc.columns(['ownerId', 'personGroupId']).doUpdateSet((eb) => removeUndefinedKeys({
            name: eb.ref('excluded.name'),
            birthDate: eb.ref('excluded.birthDate'),
            thumbnailPath: eb.ref('excluded.thumbnailPath'),
            faceAssetId: eb.ref('excluded.faceAssetId'),
            isHidden: eb.ref('excluded.isHidden'),
            isFavorite: eb.ref('excluded.isFavorite'),
            color: eb.ref('excluded.color'),
        }, people[0])))
            .execute();
    }
    getFacesByIds(ids, { viewingUserId }) {
        if (ids.length === 0) {
            return Promise.resolve([]);
        }
        const assetIds = [];
        const personGroupIds = [];
        for (const { assetId, personGroupId } of ids) {
            assetIds.push(assetId);
            personGroupIds.push(personGroupId);
        }
        return this.db
            .selectFrom('asset_face')
            .selectAll('asset_face')
            .select(withPerson({ viewingUserId }))
            .where('asset_face.assetId', 'in', assetIds)
            .where('asset_face.personGroupId', 'in', personGroupIds)
            .where('asset_face.deletedAt', 'is', null)
            .execute();
    }
    getRandomFace(personGroupId) {
        return this.db
            .selectFrom('asset_face')
            .selectAll('asset_face')
            .where('asset_face.personGroupId', '=', personGroupId)
            .where('asset_face.deletedAt', 'is', null)
            .where('asset_face.isVisible', 'is', true)
            .executeTakeFirst();
    }
    async getLatestFaceDate() {
        const result = (await this.db
            .selectFrom('asset_job_status')
            .select((eb) => sql `${eb.fn.max('asset_job_status.facesRecognizedAt')}::text`.as('latestDate'))
            .executeTakeFirst());
        return result?.latestDate;
    }
    async createAssetFace(face) {
        await this.db.insertInto('asset_face').values(face).execute();
    }
    async deleteAssetFace(id) {
        await this.db.deleteFrom('asset_face').where('asset_face.id', '=', id).execute();
    }
    async softDeleteAssetFaces(id) {
        await this.db.updateTable('asset_face').set({ deletedAt: new Date() }).where('asset_face.id', '=', id).execute();
    }
    async updateVisibility(visible, hidden) {
        if (visible.length === 0 && hidden.length === 0) {
            return;
        }
        await this.db.transaction().execute(async (trx) => {
            if (visible.length > 0) {
                await trx
                    .updateTable('asset_face')
                    .set({ isVisible: true })
                    .where('asset_face.id', 'in', visible.map(({ id }) => id))
                    .execute();
            }
            if (hidden.length > 0) {
                await trx
                    .updateTable('asset_face')
                    .set({ isVisible: false })
                    .where('asset_face.id', 'in', hidden.map(({ id }) => id))
                    .execute();
            }
        });
    }
    getForFeatureFaceUpdate({ personGroupId, assetId }) {
        return this.db
            .selectFrom('asset_face')
            .select('asset_face.id')
            .where('asset_face.assetId', '=', assetId)
            .where('asset_face.personGroupId', '=', personGroupId)
            .where('asset_face.deletedAt', 'is', null)
            .innerJoin('asset', (join) => join.onRef('asset.id', '=', 'asset_face.assetId').on('asset.isOffline', '=', false))
            .executeTakeFirst();
    }
    getForMergePerson(personGroupIds) {
        return this.db
            .selectFrom('person')
            .selectAll('person')
            .where('person.personGroupId', 'in', personGroupIds)
            .execute();
    }
};
__decorate([
    GenerateSql({ params: [{ oldPersonGroupId: DummyValue.UUID, newPersonGroupId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "reassignFaces", null);
__decorate([
    GenerateSql({ params: [{ oldPersonGroupId: DummyValue.UUID, newPersonGroupId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "updateGroupId", null);
__decorate([
    GenerateSql({ params: [{ sourceType: SourceType.MachineLearning, clusterGroupId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "unassignFaces", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID], DummyValue.UUID] }),
    Chunked(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, String]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "delete", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID]] }),
    Chunked(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "deleteGroups", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "deleteEmptyGroups", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "deleteOrphanedClusterGroups", null);
__decorate([
    GenerateSql({
        params: [{ personGroupId: null, sourceType: SourceType.MachineLearning, clusterGroupId: DummyValue.UUID }],
        stream: true,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getAllFaces", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { year: 2025, month: 1, day: 1 }] }, { name: 'leap day fallback', params: [DummyValue.UUID, { year: 2025, month: 2, day: 28 }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "forBirthdayMemories", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getFileSamples", null);
__decorate([
    GenerateSql({ params: [{ take: 1, skip: 0 }, DummyValue.UUID, { withHidden: false, partnerIds: [DummyValue.UUID] }] }, {
        name: 'closest person',
        params: [
            { take: 1, skip: 0 },
            DummyValue.UUID,
            { withHidden: false, partnerIds: [], closestPersonId: DummyValue.UUID },
        ],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "getAllForUser", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getAllWithoutFaces", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { viewingUserId: DummyValue.UUID, isVisible: true }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getFaces", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { viewingUserId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getFaceById", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getFaceForFacialRecognitionJob", null);
__decorate([
    GenerateSql({ params: [{ ownerId: DummyValue.UUID, personGroupId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getDataForThumbnailGenerationJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "reassignFace", null);
__decorate([
    GenerateSql({ params: [{ ownerId: DummyValue.UUID, personGroupId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getByGroupId", null);
__decorate([
    GenerateSql({ params: [{ ownerId: DummyValue.UUID, personGroupId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getForThumbnail", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, DummyValue.STRING, { withHidden: true }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getByName", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { withHidden: true }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "getDistinctNames", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { ownerId: DummyValue.UUID, partnerIds: [DummyValue.UUID] }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "getStatistics", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "createGroup", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, newClusterId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "reassignCluster", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, 2] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "createGroups", null);
__decorate([
    GenerateSql({ params: [[], [], [{ faceId: DummyValue.UUID, embedding: DummyValue.VECTOR }]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Array, Array]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "refreshFaces", null);
__decorate([
    GenerateSql({ params: [{ userId: DummyValue.UUID, personGroupId: DummyValue.UUID }, { name: DummyValue.STRING }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "updateForWritableOwners", null);
__decorate([
    GenerateSql({
        params: [[{ assetId: DummyValue.UUID, personGroupId: DummyValue.UUID }], { viewingUserId: DummyValue.UUID }],
    }),
    ChunkedArray(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getFacesByIds", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getRandomFace", null);
__decorate([
    GenerateSql(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "getLatestFaceDate", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "deleteAssetFace", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "softDeleteAssetFaces", null);
__decorate([
    GenerateSql({ params: [[], []] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Array]),
    __metadata("design:returntype", Promise)
], PersonRepository.prototype, "updateVisibility", null);
__decorate([
    GenerateSql({ params: [{ personGroupId: DummyValue.UUID, assetId: DummyValue.UUID }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getForFeatureFaceUpdate", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", void 0)
], PersonRepository.prototype, "getForMergePerson", null);
PersonRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], PersonRepository);
export { PersonRepository };
//# sourceMappingURL=person.repository.js.map
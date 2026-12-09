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
import { jsonArrayFrom, jsonObjectFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { AssetFileType, AssetStatus, AssetType, AssetVisibility } from "../enum.js";
import { anyUuid, asUuid, withAudioStream, withDefaultVisibility, withEdits, withExif, withExifInner, withFaces, withFilePath, withFiles, withVideoFormat, withVideoStream, } from "../utils/database.js";
import { mimeTypes } from "../utils/mime-types.js";
let AssetJobRepository = class AssetJobRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    getForSearchDuplicatesJob(id) {
        return this.db
            .selectFrom('asset')
            .where('asset.id', '=', asUuid(id))
            .leftJoin('smart_search', 'asset.id', 'smart_search.assetId')
            .select(['id', 'type', 'ownerId', 'duplicateId', 'stackId', 'visibility', 'smart_search.embedding'])
            .limit(1)
            .executeTakeFirst();
    }
    getForSidecarWriteJob(id) {
        return this.db
            .selectFrom('asset')
            .where('asset.id', '=', asUuid(id))
            .select(['id', 'originalPath'])
            .select((eb) => withFiles(eb, AssetFileType.Sidecar))
            .$call(withExifInner)
            .limit(1)
            .executeTakeFirst();
    }
    getForSidecarCheckJob(id) {
        return this.db
            .selectFrom('asset')
            .where('asset.id', '=', asUuid(id))
            .select(['id', 'originalPath'])
            .select((eb) => withFiles(eb, AssetFileType.Sidecar))
            .limit(1)
            .executeTakeFirst();
    }
    streamForThumbnailJob(options) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id', 'asset.isEdited'])
            .where('asset.deletedAt', 'is', null)
            .where('asset.visibility', '!=', sql.lit(AssetVisibility.Hidden))
            .$if(!options.force, (qb) => qb
            .innerJoin('asset_job_status', 'asset_job_status.assetId', 'asset.id')
            .where(({ and, eb, exists, not, or, selectFrom }) => {
            const file = (type) => selectFrom('asset_file').whereRef('assetId', '=', 'asset.id').where('type', '=', sql.lit(type));
            const conditions = [
                not(exists(file(AssetFileType.Thumbnail))),
                not(exists(file(AssetFileType.Preview))),
                and([
                    eb('asset.isEdited', '=', sql.lit(true)),
                    not(exists(file(AssetFileType.FullSize).where('asset_file.isEdited', '=', sql.lit(true)))),
                ]),
                eb('asset.thumbhash', 'is', null),
            ];
            if (options.fullsizeEnabled) {
                const isWebUnsupported = sql.join(Object.keys(mimeTypes.webUnsupportedImage).map((ext) => sql.lit(`%${ext}`)));
                conditions.push(and([
                    not(exists(file(AssetFileType.FullSize))),
                    eb(sql `f_unaccent(asset."originalFileName")`, 'like', sql `any(array[${isWebUnsupported}]::text[])`),
                ]));
            }
            return or(conditions);
        }))
            .stream();
    }
    getForMigrationJob(id) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id', 'asset.ownerId'])
            .select(withFiles)
            .where('asset.id', '=', id)
            .executeTakeFirst();
    }
    getForGenerateThumbnailJob(id) {
        return this.db
            .selectFrom('asset')
            .select([
            'asset.id',
            'asset.visibility',
            'asset.originalFileName',
            'asset.originalPath',
            'asset.ownerId',
            'asset.thumbhash',
            'asset.type',
        ])
            .select((eb) => jsonArrayFrom(eb
            .selectFrom('asset_file')
            .select(columns.assetFilesForThumbnail)
            .whereRef('asset_file.assetId', '=', 'asset.id')
            .where('asset_file.type', 'in', [AssetFileType.Thumbnail, AssetFileType.Preview, AssetFileType.FullSize])).as('files'))
            .select(withEdits)
            .$call(withExifInner)
            .leftJoin('asset_video', 'asset_video.assetId', 'asset.id')
            .select((eb) => withVideoStream(eb).as('videoStream'))
            .select((eb) => withVideoFormat(eb).as('format'))
            .where('asset.id', '=', id)
            .executeTakeFirst();
    }
    getForMetadataExtraction(id) {
        return this.db
            .selectFrom('asset')
            .select(columns.asset)
            .select(withFaces)
            .select((eb) => withFiles(eb, AssetFileType.Sidecar))
            .innerJoin('user', 'user.id', 'asset.ownerId')
            .select(['user.clusterGroupId'])
            .where('asset.id', '=', id)
            .executeTakeFirst();
    }
    async getLockedPropertiesForMetadataExtraction(assetId) {
        return this.db
            .selectFrom('asset_exif')
            .select('asset_exif.lockedProperties')
            .where('asset_exif.assetId', '=', assetId)
            .executeTakeFirst()
            .then((row) => row?.lockedProperties ?? []);
    }
    getAlbumThumbnailFiles(id, fileType) {
        return this.db
            .selectFrom('asset_file')
            .select(columns.assetFiles)
            .where('asset_file.assetId', '=', id)
            .$if(!!fileType, (qb) => qb.where('asset_file.type', '=', fileType))
            .execute();
    }
    assetsWithPreviews() {
        return this.db
            .selectFrom('asset')
            .where('asset.visibility', '!=', AssetVisibility.Hidden)
            .where('asset.deletedAt', 'is', null)
            .innerJoin('asset_job_status as job_status', 'assetId', 'asset.id')
            .where((eb) => eb.exists((qb) => qb
            .selectFrom('asset_file')
            .whereRef('assetId', '=', 'asset.id')
            .where('asset_file.type', '=', AssetFileType.Preview)));
    }
    streamForSearchDuplicates(force) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id'])
            .where('asset.deletedAt', 'is', null)
            .innerJoin('smart_search', 'asset.id', 'smart_search.assetId')
            .$call(withDefaultVisibility)
            .$if(!force, (qb) => qb
            .innerJoin('asset_job_status as job_status', 'job_status.assetId', 'asset.id')
            .where('job_status.duplicatesDetectedAt', 'is', null))
            .stream();
    }
    streamForEncodeClip(force) {
        return this.assetsWithPreviews()
            .select(['asset.id'])
            .$if(!force, (qb) => qb.where((eb) => eb.not((eb) => eb.exists(eb.selectFrom('smart_search').whereRef('assetId', '=', 'asset.id')))))
            .stream();
    }
    getForClipEncoding(id) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id', 'asset.visibility'])
            .select((eb) => withFiles(eb, AssetFileType.Preview))
            .where('asset.id', '=', id)
            .executeTakeFirst();
    }
    getForDetectFacesJob(id) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id', 'asset.visibility'])
            .$call(withExifInner)
            .select((eb) => withFaces(eb, true, true))
            .select((eb) => jsonObjectFrom(eb
            .selectFrom('asset_file')
            .select(columns.assetFiles)
            .whereRef('asset_file.assetId', '=', 'asset.id')
            .where('asset_file.type', '=', sql.lit(AssetFileType.Preview))
            .orderBy('asset_file.isEdited', 'desc')
            .limit(sql.lit(1))).as('previewFile'))
            .where('asset.id', '=', id)
            .executeTakeFirst();
    }
    getForOcr(id) {
        return this.db
            .selectFrom('asset')
            .select((eb) => ['asset.ownerId', 'asset.visibility', withFilePath(eb, AssetFileType.Preview).as('previewFile')])
            .where('asset.id', '=', id)
            .executeTakeFirst();
    }
    getForSyncAssets(ids) {
        return this.db
            .selectFrom('asset')
            .select([
            'asset.id',
            'asset.isOffline',
            'asset.libraryId',
            'asset.originalPath',
            'asset.status',
            'asset.fileModifiedAt',
        ])
            .where('asset.id', '=', anyUuid(ids))
            .execute();
    }
    getForAssetDeletion(id) {
        return this.db
            .selectFrom('asset')
            .select([
            'asset.id',
            'asset.visibility',
            'asset.libraryId',
            'asset.ownerId',
            'asset.livePhotoVideoId',
            'asset.originalPath',
            'asset.isOffline',
        ])
            .$call(withExif)
            .select(withFiles)
            .leftJoinLateral((eb) => eb
            .selectFrom('stack')
            .whereRef('stack.id', '=', 'asset.stackId')
            .select((eb) => [
            'stack.id',
            'stack.primaryAssetId',
            jsonArrayFrom(eb
                .selectFrom('asset as stack_asset')
                .select(['stack_asset.id'])
                .whereRef('stack_asset.stackId', '=', 'stack.id')
                .whereRef('stack_asset.id', '!=', 'stack.primaryAssetId')
                .where('stack_asset.visibility', '=', sql.val(AssetVisibility.Timeline))
                .where('stack_asset.status', '!=', sql.val(AssetStatus.Deleted))).as('assets'),
        ])
            .as('stack_result'), (join) => join.onTrue())
            .select((eb) => eb.fn
            .toJson(eb.table('stack_result'))
            .$castTo()
            .as('stack'))
            .where('asset.id', '=', id)
            .executeTakeFirst();
    }
    streamForVideoConversion(force) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id'])
            .where('asset.type', '=', sql.lit(AssetType.Video))
            .$if(!force, (qb) => qb.where((eb) => eb.not(eb.exists(eb
            .selectFrom('asset_file')
            .select('asset_file.id')
            .whereRef('asset_file.assetId', '=', 'asset.id')
            .where('asset_file.type', '=', sql.lit(AssetFileType.EncodedVideo))))))
            .where('asset.deletedAt', 'is', null)
            .stream();
    }
    getForVideoConversion(id) {
        return this.db
            .selectFrom('asset')
            .innerJoin('asset_exif', 'asset.id', 'asset_exif.assetId')
            .innerJoin('asset_video', 'asset_video.assetId', 'asset.id')
            .leftJoin('asset_audio', 'asset_audio.assetId', 'asset.id')
            .select(['asset.id', 'asset.ownerId', 'asset.originalPath'])
            .select(withFiles)
            .select((eb) => withAudioStream(eb).as('audioStream'))
            .select((eb) => withVideoStream(eb).$notNull().as('videoStream'))
            .select((eb) => withVideoFormat(eb).$notNull().as('format'))
            .where('asset.id', '=', id)
            .where('asset.type', '=', sql.lit(AssetType.Video))
            .executeTakeFirst();
    }
    streamForMetadataExtraction(force) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id'])
            .$if(!force, (qb) => qb
            .leftJoin('asset_job_status', 'asset_job_status.assetId', 'asset.id')
            .where((eb) => eb.or([eb('asset_job_status.metadataExtractedAt', 'is', null), eb('asset_job_status.assetId', 'is', null)])))
            .where('asset.deletedAt', 'is', null)
            .stream();
    }
    storageTemplateAssetQuery() {
        return this.db
            .selectFrom('asset')
            .innerJoin('asset_exif', 'asset.id', 'asset_exif.assetId')
            .select([
            'asset.id',
            'asset.ownerId',
            'asset.type',
            'asset.checksum',
            'asset.originalPath',
            'asset.isExternal',
            'asset.visibility',
            'asset.originalFileName',
            'asset.livePhotoVideoId',
            'asset.fileCreatedAt',
            'asset_exif.timeZone',
            'asset_exif.fileSizeInByte',
            'asset_exif.make',
            'asset_exif.model',
            'asset_exif.lensModel',
        ])
            .select((eb) => withFiles(eb, AssetFileType.Sidecar))
            .where('asset.deletedAt', 'is', null);
    }
    getForStorageTemplateJob(id, options) {
        return this.storageTemplateAssetQuery()
            .where('asset.id', '=', id)
            .$if(!options?.includeHidden, (qb) => qb.where('asset.visibility', '!=', AssetVisibility.Hidden))
            .executeTakeFirst();
    }
    streamForStorageTemplateJob() {
        return this.storageTemplateAssetQuery().where('asset.visibility', '!=', AssetVisibility.Hidden).stream();
    }
    streamForDeletedJob(trashedBefore) {
        return this.db.selectFrom('asset').select(['id']).where('asset.deletedAt', '<=', trashedBefore).stream();
    }
    streamForSidecar(force) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id'])
            .$if(!force, (qb) => qb.where((eb) => eb.not(eb.exists(eb
            .selectFrom('asset_file')
            .select('asset_file.id')
            .whereRef('asset_file.assetId', '=', 'asset.id')
            .where('asset_file.type', '=', AssetFileType.Sidecar)))))
            .stream();
    }
    streamForDetectFacesJob(force) {
        return this.assetsWithPreviews()
            .$if(force === false, (qb) => qb.where('job_status.facesRecognizedAt', 'is', null))
            .select(['asset.id'])
            .orderBy('asset.fileCreatedAt', 'desc')
            .stream();
    }
    streamForOcrJob(force) {
        return this.db
            .selectFrom('asset')
            .select(['asset.id'])
            .$if(!force, (qb) => qb
            .innerJoin('asset_job_status', 'asset_job_status.assetId', 'asset.id')
            .where('asset_job_status.ocrAt', 'is', null))
            .where('asset.deletedAt', 'is', null)
            .where('asset.visibility', '!=', AssetVisibility.Hidden)
            .stream();
    }
    streamForMigrationJob() {
        return this.db.selectFrom('asset').select(['id']).where('asset.deletedAt', 'is', null).stream();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForSearchDuplicatesJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForSidecarWriteJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForSidecarCheckJob", null);
__decorate([
    GenerateSql({ params: [{ force: false, fullsizeEnabled: true }], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForThumbnailJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForMigrationJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForGenerateThumbnailJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForMetadataExtraction", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AssetJobRepository.prototype, "getLockedPropertiesForMetadataExtraction", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, AssetFileType.Thumbnail] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getAlbumThumbnailFiles", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForSearchDuplicates", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForEncodeClip", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForClipEncoding", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForDetectFacesJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForOcr", null);
__decorate([
    GenerateSql({ params: [[DummyValue.UUID]] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForSyncAssets", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForAssetDeletion", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForVideoConversion", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForVideoConversion", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForMetadataExtraction", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "getForStorageTemplateJob", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForStorageTemplateJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.DATE], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Date]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForDeletedJob", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForSidecar", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForDetectFacesJob", null);
__decorate([
    GenerateSql({ params: [], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForOcrJob", null);
__decorate([
    GenerateSql({ params: [DummyValue.DATE], stream: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AssetJobRepository.prototype, "streamForMigrationJob", null);
AssetJobRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], AssetJobRepository);
export { AssetJobRepository };
//# sourceMappingURL=asset-job.repository.js.map
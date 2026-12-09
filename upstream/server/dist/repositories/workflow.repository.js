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
import { WorkflowTrigger } from '@immich/plugin-sdk';
import { Injectable } from '@nestjs/common';
import { jsonArrayFrom, jsonObjectFrom } from 'kysely/helpers/postgres';
import { InjectKysely } from 'nestjs-kysely';
import { columns } from "../database.js";
import { DummyValue, GenerateSql } from "../decorators.js";
import { WorkflowGetLogsDto } from "../dtos/workflow.dto.js";
import { withTags } from "../utils/database.js";
let WorkflowRepository = class WorkflowRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    queryBuilder(db) {
        return (db ?? this.db)
            .selectFrom('workflow')
            .select([
            'workflow.id',
            'workflow.name',
            'workflow.description',
            'workflow.trigger',
            'workflow.enabled',
            'workflow.createdAt',
            'workflow.updatedAt',
            'workflow.logging',
        ])
            .select((eb) => [
            jsonArrayFrom(eb
                .selectFrom('workflow_step')
                .innerJoin('plugin_method', 'plugin_method.id', 'workflow_step.pluginMethodId')
                .innerJoin('plugin', 'plugin.id', 'plugin_method.pluginId')
                .whereRef('workflow.id', '=', 'workflow_step.workflowId')
                .select([
                'plugin.name as pluginName',
                'plugin_method.name as methodName',
                'workflow_step.config',
                'workflow_step.enabled',
            ])
                .orderBy('workflow_step.order', 'asc')).as('steps'),
        ]);
    }
    search(dto) {
        return this.queryBuilder()
            .$if(!!dto.id, (qb) => qb.where('id', '=', dto.id))
            .$if(!!dto.userId, (qb) => qb.where('ownerId', '=', dto.userId))
            .$if(!!dto.trigger, (qb) => qb.where('trigger', '=', dto.trigger))
            .$if(dto.enabled !== undefined, (qb) => qb.where('enabled', '=', dto.enabled))
            .orderBy('createdAt', 'desc')
            .execute();
    }
    get(id) {
        return this.queryBuilder().where('id', '=', id).executeTakeFirst();
    }
    getForWorkflowRun(id) {
        return this.db
            .selectFrom('workflow')
            .select(['workflow.id', 'workflow.name', 'workflow.trigger', 'workflow.logging'])
            .select((eb) => [
            jsonArrayFrom(eb
                .selectFrom('workflow_step')
                .innerJoin('plugin_method', 'plugin_method.id', 'workflow_step.pluginMethodId')
                .whereRef('workflow_step.workflowId', '=', 'workflow.id')
                .where('workflow_step.enabled', '=', true)
                .orderBy('workflow_step.order', 'asc')
                .select([
                'workflow_step.id',
                'workflow_step.config',
                'plugin_method.pluginId as pluginId',
                'plugin_method.name as methodName',
                'plugin_method.types as types',
                'plugin_method.hostFunctions',
                'plugin_method.allowedHosts',
            ])).as('steps'),
        ])
            .where('id', '=', id)
            .where('enabled', '=', true)
            .executeTakeFirst();
    }
    create(dto, steps) {
        return this.db.transaction().execute(async (tx) => {
            const { id } = await tx.insertInto('workflow').values(dto).returning(['id']).executeTakeFirstOrThrow();
            return this.replaceAndReturn(tx, id, steps);
        });
    }
    update(id, dto, steps) {
        return this.db.transaction().execute(async (tx) => {
            if (dto.logging === false) {
                await tx.deleteFrom('workflow_log').where('workflowId', '=', id).execute();
            }
            if (Object.values(dto).some((prop) => prop !== undefined)) {
                await tx.updateTable('workflow').set(dto).where('id', '=', id).executeTakeFirstOrThrow();
            }
            return this.replaceAndReturn(tx, id, steps);
        });
    }
    getLogs(id, dto) {
        return this.db
            .selectFrom('workflow_log')
            .select([
            'workflow_log.id',
            'workflow_log.createdAt',
            'workflow_log.result',
            'workflow_log.workflowId',
            'workflow_log.workflowStepId',
            'workflow_log.triggerDataId',
        ])
            .where('workflow_log.workflowId', '=', id)
            .select((eb) => [
            jsonObjectFrom(eb
                .selectFrom('workflow_step')
                .whereRef('workflow_step.id', '=', 'workflow_log.workflowStepId')
                .innerJoin('plugin_method', 'plugin_method.id', 'workflow_step.pluginMethodId')
                .select(['plugin_method.pluginId', 'plugin_method.name as methodName', 'workflow_step.order'])).as('step'),
        ])
            .$if(dto.result !== undefined, (qb) => qb.where('workflow_log.result', '=', dto.result))
            .$if(dto.before !== undefined, (qb) => qb.where('workflow_log.createdAt', '<', dto.before))
            .orderBy('workflow_log.createdAt', 'desc')
            .limit(dto.limit)
            .execute();
    }
    log(dto) {
        return this.db.insertInto('workflow_log').values(dto).execute();
    }
    async updateStep(id, dto) {
        await this.db.updateTable('workflow_step').where('workflow_step.id', '=', id).set(dto).execute();
    }
    async replaceAndReturn(tx, workflowId, steps) {
        if (steps) {
            await tx.deleteFrom('workflow_step').where('workflowId', '=', workflowId).execute();
            if (steps.length > 0) {
                await tx
                    .insertInto('workflow_step')
                    .values(steps.map((step, i) => ({
                    workflowId,
                    enabled: step.enabled ?? true,
                    pluginMethodId: step.pluginMethodId,
                    config: step.config,
                    order: i,
                })))
                    .returningAll()
                    .execute();
            }
        }
        return this.queryBuilder(tx).where('id', '=', workflowId).executeTakeFirstOrThrow();
    }
    async delete(id) {
        await this.db.deleteFrom('workflow').where('id', '=', id).execute();
    }
    getForAssetV1(assetId, trigger) {
        return this.db
            .selectFrom('asset')
            .leftJoin('asset_exif', 'asset_exif.assetId', 'asset.id')
            .select((eb) => [
            ...columns.workflowAssetV1,
            withTags,
            jsonObjectFrom(eb
                .selectFrom('asset_exif')
                .select([
                'asset_exif.make',
                'asset_exif.model',
                'asset_exif.orientation',
                'asset_exif.dateTimeOriginal',
                'asset_exif.modifyDate',
                'asset_exif.exifImageWidth',
                'asset_exif.exifImageHeight',
                'asset_exif.fileSizeInByte',
                'asset_exif.lensModel',
                'asset_exif.fNumber',
                'asset_exif.focalLength',
                'asset_exif.iso',
                'asset_exif.latitude',
                'asset_exif.longitude',
                'asset_exif.city',
                'asset_exif.state',
                'asset_exif.country',
                'asset_exif.description',
                'asset_exif.fps',
                'asset_exif.exposureTime',
                'asset_exif.livePhotoCID',
                'asset_exif.timeZone',
                'asset_exif.projectionType',
                'asset_exif.profileDescription',
                'asset_exif.colorspace',
                'asset_exif.bitsPerSample',
                'asset_exif.autoStackId',
                'asset_exif.rating',
                'asset_exif.tags',
                'asset_exif.updatedAt',
            ])
                .whereRef('asset_exif.assetId', '=', 'asset.id')).as('exifInfo'),
            ...(trigger === WorkflowTrigger.AssetOcrExtraction
                ? [
                    jsonArrayFrom(eb
                        .selectFrom('asset_ocr')
                        .select(['asset_ocr.text', 'asset_ocr.textScore', 'asset_ocr.boxScore'])
                        .whereRef('asset_ocr.assetId', '=', 'asset.id')
                        .where('isVisible', '=', true)).as('ocr'),
                ]
                : []),
        ])
            .where('id', '=', assetId)
            .executeTakeFirstOrThrow();
    }
};
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkflowRepository.prototype, "search", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkflowRepository.prototype, "get", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkflowRepository.prototype, "getForWorkflowRun", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID, { result: undefined }] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, WorkflowGetLogsDto]),
    __metadata("design:returntype", void 0)
], WorkflowRepository.prototype, "getLogs", null);
__decorate([
    GenerateSql({ params: [DummyValue.UUID] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WorkflowRepository.prototype, "delete", null);
WorkflowRepository = __decorate([
    Injectable(),
    __param(0, InjectKysely()),
    __metadata("design:paramtypes", [Function])
], WorkflowRepository);
export { WorkflowRepository };
//# sourceMappingURL=workflow.repository.js.map
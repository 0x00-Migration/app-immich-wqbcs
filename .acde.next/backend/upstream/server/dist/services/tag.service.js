var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { OnJob } from "../decorators.js";
import { mapTag, } from "../dtos/tag.dto.js";
import { JobName, JobStatus, Permission, QueueName } from "../enum.js";
import { BaseService } from "./base.service.js";
import { addAssets, removeAssets } from "../utils/asset.util.js";
import { updateLockedColumns } from "../utils/database.js";
import { findOrFail } from "../utils/misc.js";
import { upsertTags } from "../utils/tag.js";
let TagService = class TagService extends BaseService {
    async getAll(auth) {
        const tags = await this.tagRepository.getAll(auth.user.id);
        return tags.map((tag) => mapTag(tag));
    }
    async get(auth, id) {
        await this.requireAccess({ auth, permission: Permission.TagRead, ids: [id] });
        const tag = await this.findOrFail(id);
        return mapTag(tag);
    }
    async create(auth, dto) {
        let parent;
        if (dto.parentId) {
            await this.requireAccess({ auth, permission: Permission.TagRead, ids: [dto.parentId] });
            parent = await this.tagRepository.get(dto.parentId);
            if (!parent) {
                throw new BadRequestException('Tag not found');
            }
        }
        const userId = auth.user.id;
        const value = parent ? `${parent.value}/${dto.name}` : dto.name;
        const duplicate = await this.tagRepository.getByValue(userId, value);
        if (duplicate) {
            throw new BadRequestException(`A tag with that name already exists`);
        }
        const { color } = dto;
        const tag = await this.tagRepository.create({ userId, value, color, parentId: parent?.id });
        return mapTag(tag);
    }
    async update(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.TagUpdate, ids: [id] });
        const { name, color } = dto;
        const existing = await this.findOrFail(id);
        let value;
        if (name) {
            const parts = existing.value.split('/');
            parts[parts.length - 1] = name;
            value = parts.join('/');
        }
        else {
            value = existing.value;
        }
        const assetIds = value === existing.value ? [] : await this.tagRepository.getAssetIdsByTagId(id);
        const tag = await this.tagRepository.update(id, { value, color });
        await this.syncAssetTags(assetIds);
        return mapTag(tag);
    }
    async upsert(auth, dto) {
        const tags = await upsertTags(this.tagRepository, { userId: auth.user.id, tags: dto.tags });
        return tags.map((tag) => mapTag(tag));
    }
    async remove(auth, id) {
        await this.requireAccess({ auth, permission: Permission.TagDelete, ids: [id] });
        const assetIds = await this.tagRepository.getAssetIdsByTagId(id);
        await this.tagRepository.delete(id);
        await this.syncAssetTags(assetIds);
    }
    async bulkTagAssets(auth, dto) {
        const [tagIds, assetIds] = await Promise.all([
            this.checkAccess({ auth, permission: Permission.TagAsset, ids: dto.tagIds }),
            this.checkAccess({ auth, permission: Permission.AssetUpdate, ids: dto.assetIds }),
        ]);
        const items = [];
        for (const tagId of tagIds) {
            for (const assetId of assetIds) {
                items.push({ tagId, assetId });
            }
        }
        const results = await this.tagRepository.upsertAssetIds(items);
        for (const assetId of new Set(results.map((item) => item.assetId))) {
            await this.updateTags(assetId);
            await this.eventRepository.emit('AssetTag', { assetId, userId: auth.user.id });
        }
        return { count: results.length };
    }
    async addAssets(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.TagAsset, ids: [id] });
        const results = await addAssets(auth, { access: this.accessRepository, bulk: this.tagRepository }, { parentId: id, assetIds: dto.ids, permission: Permission.AssetUpdate });
        for (const { id: assetId, success } of results) {
            if (!success) {
                continue;
            }
            await this.updateTags(assetId);
            await this.eventRepository.emit('AssetTag', { assetId, userId: auth.user.id });
        }
        return results;
    }
    async removeAssets(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.TagAsset, ids: [id] });
        const results = await removeAssets(auth, { access: this.accessRepository, bulk: this.tagRepository }, { parentId: id, assetIds: dto.ids, canAlwaysRemove: Permission.TagDelete });
        for (const { id: assetId, success } of results) {
            if (!success) {
                continue;
            }
            await this.updateTags(assetId);
            await this.eventRepository.emit('AssetUntag', { assetId });
        }
        return results;
    }
    async handleTagCleanup() {
        await this.tagRepository.deleteEmptyTags();
        return JobStatus.Success;
    }
    findOrFail(id) {
        return findOrFail(() => this.tagRepository.get(id), 'Tag');
    }
    async updateTags(assetId) {
        const { tags } = await this.assetRepository.getForUpdateTags(assetId);
        await this.assetRepository.upsertExif({
            exif: updateLockedColumns({ assetId, tags: tags.map(({ value }) => value) }),
            lockedPropertiesBehavior: 'append',
        });
    }
    async syncAssetTags(assetIds) {
        if (assetIds.length === 0) {
            return;
        }
        for (const assetId of assetIds) {
            await this.updateTags(assetId);
        }
        await this.jobRepository.queueAll(assetIds.map((id) => ({ name: JobName.SidecarWrite, data: { id } })));
    }
};
__decorate([
    OnJob({ name: JobName.TagCleanup, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TagService.prototype, "handleTagCleanup", null);
TagService = __decorate([
    Injectable()
], TagService);
export { TagService };
//# sourceMappingURL=tag.service.js.map
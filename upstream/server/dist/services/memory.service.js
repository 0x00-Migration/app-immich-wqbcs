var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { shuffle } from 'lodash-es';
import { DateTime } from 'luxon';
import { OnJob } from "../decorators.js";
import { mapMemory, } from "../dtos/memory.dto.js";
import { DatabaseLock, JobName, MemoryType, Permission, QueueName, SystemMetadataKey } from "../enum.js";
import { BaseService } from "./base.service.js";
import { addAssets, removeAssets } from "../utils/asset.util.js";
import { findOrFail } from "../utils/misc.js";
const DAYS = 3;
const DAYS_UNTIL_BIRTHDAY = 3;
const BIRTHDAY_MEMORY_ASSETS_PER_YEAR = 5;
const MEMORY_ASSET_LIMIT = 25;
let MemoryService = class MemoryService extends BaseService {
    async onMemoriesCreate() {
        const users = await this.userRepository.getList({ withDeleted: false });
        await this.databaseRepository.withLock(DatabaseLock.MemoryCreation, async () => {
            const state = await this.systemMetadataRepository.get(SystemMetadataKey.MemoriesState);
            const start = DateTime.utc().startOf('day').minus({ days: DAYS });
            const lastOnThisDayDate = state?.lastOnThisDayDate ? DateTime.fromISO(state.lastOnThisDayDate) : start;
            for (let i = 0; i <= DAYS * 2; i++) {
                const target = start.plus({ days: i });
                if (lastOnThisDayDate >= target) {
                    continue;
                }
                this.logger.log(`Creating memories for ${target.toISO()}`);
                try {
                    await Promise.all(users.map((owner) => Promise.all([
                        this.createOnThisDayMemories(owner.id, target),
                        this.createBirthdayMemories(owner.id, target),
                    ])));
                }
                catch (error) {
                    this.logger.error(`Failed to create memories for ${target.toISO()}: ${error}`);
                }
                await this.systemMetadataRepository.set(SystemMetadataKey.MemoriesState, {
                    ...state,
                    lastOnThisDayDate: target.toISO(),
                });
            }
        });
    }
    async createOnThisDayMemories(ownerId, target) {
        const showAt = target.startOf('day').toISO();
        const hideAt = target.endOf('day').toISO();
        const memories = await this.assetRepository.getByDayOfYear([ownerId], target);
        await Promise.all(memories.map(({ year, assets }) => this.memoryRepository.create({
            ownerId,
            type: MemoryType.OnThisDay,
            data: { year },
            memoryAt: target.set({ year }).toISO(),
            showAt,
            hideAt,
        }, new Set(assets.map(({ id }) => id)))));
    }
    async createBirthdayMemories(ownerId, target) {
        const people = await this.personRepository.forBirthdayMemories(ownerId, target);
        if (people.length === 0) {
            return;
        }
        const showAt = target.minus({ days: DAYS_UNTIL_BIRTHDAY }).startOf('day').toISO();
        const hideAt = target.endOf('day').toISO();
        await Promise.all(people.map(async ({ personGroupId, name: personName, birthDate }) => {
            const assets = await this.getBirthdayAssets(ownerId, personGroupId, birthDate, target);
            if (assets.length === 0) {
                return;
            }
            await this.memoryRepository.create({
                ownerId,
                type: MemoryType.Birthday,
                data: { personId: personGroupId, personName, year: birthDate.year },
                memoryAt: target.startOf('day').toISO(),
                showAt,
                hideAt,
            }, new Set(assets.map(({ id }) => id)));
        }));
    }
    async getBirthdayAssets(ownerId, personGroupId, birthDate, until) {
        const years = await this.memoryRepository.getPersonBirthdayYears(ownerId, personGroupId, birthDate, until);
        if (years.length === 0) {
            return [];
        }
        let birthdayYears = years;
        let assetsPerYear = Math.min(BIRTHDAY_MEMORY_ASSETS_PER_YEAR, Math.floor(MEMORY_ASSET_LIMIT / years.length));
        if (years.length > MEMORY_ASSET_LIMIT) {
            birthdayYears = shuffle(years)
                .slice(0, MEMORY_ASSET_LIMIT)
                .sort((a, b) => b - a);
            assetsPerYear = 1;
        }
        const assets = await Promise.all(birthdayYears.map((year) => this.memoryRepository.getPersonAssetsByDate(ownerId, personGroupId, { ...birthDate, year }, assetsPerYear)));
        return assets.flat();
    }
    async onMemoriesCleanup() {
        await this.memoryRepository.cleanup();
    }
    async search(auth, dto) {
        const memories = await this.memoryRepository.search(auth.user.id, dto);
        return memories
            .filter((memory) => memory.assets && memory.assets.length > 0)
            .map((memory) => mapMemory(memory, auth));
    }
    statistics(auth, dto) {
        return this.memoryRepository.statistics(auth.user.id, dto);
    }
    async get(auth, id) {
        await this.requireAccess({ auth, permission: Permission.MemoryRead, ids: [id] });
        const memory = await this.findOrFail(id);
        return mapMemory(memory, auth);
    }
    async create(auth, dto) {
        const assetIds = dto.assetIds || [];
        const allowedAssetIds = await this.checkAccess({
            auth,
            permission: Permission.AssetUpdate,
            ids: assetIds,
        });
        const memory = await this.memoryRepository.create({
            ownerId: auth.user.id,
            type: dto.type,
            data: dto.data,
            isSaved: dto.isSaved,
            memoryAt: dto.memoryAt,
            showAt: dto.showAt,
            hideAt: dto.hideAt,
            seenAt: dto.seenAt,
        }, allowedAssetIds);
        return mapMemory(memory, auth);
    }
    async update(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.MemoryUpdate, ids: [id] });
        const memory = await this.memoryRepository.update(id, {
            isSaved: dto.isSaved,
            memoryAt: dto.memoryAt,
            seenAt: dto.seenAt,
        });
        return mapMemory(memory, auth);
    }
    async remove(auth, id) {
        await this.requireAccess({ auth, permission: Permission.MemoryDelete, ids: [id] });
        await this.memoryRepository.delete(id);
    }
    async addAssets(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.MemoryRead, ids: [id] });
        const repos = { access: this.accessRepository, bulk: this.memoryRepository };
        const results = await addAssets(auth, repos, {
            parentId: id,
            assetIds: dto.ids,
            permission: Permission.AssetUpdate,
        });
        const hasSuccess = results.some(({ success }) => success);
        if (hasSuccess) {
            await this.memoryRepository.update(id, { updatedAt: new Date() });
        }
        return results;
    }
    async removeAssets(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.MemoryUpdate, ids: [id] });
        const repos = { access: this.accessRepository, bulk: this.memoryRepository };
        const results = await removeAssets(auth, repos, {
            parentId: id,
            assetIds: dto.ids,
            canAlwaysRemove: Permission.MemoryDelete,
        });
        const hasSuccess = results.some(({ success }) => success);
        if (hasSuccess) {
            await this.memoryRepository.update(id, { id, updatedAt: new Date() });
        }
        return results;
    }
    findOrFail(id) {
        return findOrFail(() => this.memoryRepository.get(id), 'Memory');
    }
};
__decorate([
    OnJob({ name: JobName.MemoryGenerate, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MemoryService.prototype, "onMemoriesCreate", null);
__decorate([
    OnJob({ name: JobName.MemoryCleanup, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MemoryService.prototype, "onMemoriesCleanup", null);
MemoryService = __decorate([
    Injectable()
], MemoryService);
export { MemoryService };
//# sourceMappingURL=memory.service.js.map
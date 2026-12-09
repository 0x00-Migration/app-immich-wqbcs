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
import { OnEvent, OnJob } from "../decorators.js";
import { JobName, JobStatus, Permission, QueueName } from "../enum.js";
import { BaseService } from "./base.service.js";
import { batched } from "../utils/misc.js";
let TrashService = class TrashService extends BaseService {
    async restoreAssets(auth, dto) {
        const { ids } = dto;
        if (ids.length === 0) {
            return { count: 0 };
        }
        await this.requireAccess({ auth, permission: Permission.AssetDelete, ids });
        await this.trashRepository.restoreAll(ids);
        await this.eventRepository.emit('AssetRestoreAll', { assetIds: ids, userId: auth.user.id });
        this.logger.log(`Restored ${ids.length} asset(s) from trash`);
        return { count: ids.length };
    }
    async restore(auth) {
        const count = await this.trashRepository.restore(auth.user.id);
        if (count > 0) {
            this.logger.log(`Restored ${count} asset(s) from trash`);
        }
        return { count };
    }
    async empty(auth) {
        const count = await this.trashRepository.empty(auth.user.id);
        if (count > 0) {
            await this.jobRepository.queue({ name: JobName.AssetEmptyTrash, data: {} });
        }
        return { count };
    }
    async onAssetsDelete() {
        await this.jobRepository.queue({ name: JobName.AssetEmptyTrash, data: {} });
    }
    async handleEmptyTrash() {
        let count = 0;
        for await (const assets of batched(this.trashRepository.getDeletedIds())) {
            await this.jobRepository.queueAll(assets.map(({ id }) => ({ name: JobName.AssetDelete, data: { id, deleteOnDisk: true } })));
            count += assets.length;
        }
        this.logger.log(`Queued ${count} asset(s) for deletion from the trash`);
        return JobStatus.Success;
    }
};
__decorate([
    OnEvent({ name: 'AssetDeleteAll' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TrashService.prototype, "onAssetsDelete", null);
__decorate([
    OnJob({ name: JobName.AssetEmptyTrash, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TrashService.prototype, "handleEmptyTrash", null);
TrashService = __decorate([
    Injectable()
], TrashService);
export { TrashService };
//# sourceMappingURL=trash.service.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { ReactionLevel, ReactionType, mapActivity, } from "../dtos/activity.dto.js";
import { Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
let ActivityService = class ActivityService extends BaseService {
    async getAll(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AlbumRead, ids: [dto.albumId] });
        const activities = await this.activityRepository.search({
            userId: dto.userId,
            albumId: dto.albumId,
            assetId: dto.level === ReactionLevel.ALBUM ? null : dto.assetId,
            isLiked: dto.type && dto.type === ReactionType.LIKE,
        });
        return activities.map((activity) => mapActivity(activity));
    }
    async getStatistics(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AlbumRead, ids: [dto.albumId] });
        return await this.activityRepository.getStatistics({ albumId: dto.albumId, assetId: dto.assetId });
    }
    async create(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.ActivityCreate, ids: [dto.albumId] });
        const common = {
            userId: auth.user.id,
            assetId: dto.assetId,
            albumId: dto.albumId,
        };
        let activity;
        let isDuplicate = false;
        if (dto.type === ReactionType.LIKE) {
            delete dto.comment;
            [activity] = await this.activityRepository.search({
                ...common,
                assetId: dto.assetId ?? null,
                isLiked: true,
            });
            isDuplicate = !!activity;
        }
        if (!activity) {
            activity = await this.activityRepository.create({
                ...common,
                isLiked: dto.type === ReactionType.LIKE,
                comment: dto.comment,
            });
        }
        return { duplicate: isDuplicate, value: mapActivity(activity) };
    }
    async delete(auth, id) {
        await this.requireAccess({ auth, permission: Permission.ActivityDelete, ids: [id] });
        await this.activityRepository.delete(id);
    }
};
ActivityService = __decorate([
    Injectable()
], ActivityService);
export { ActivityService };
//# sourceMappingURL=activity.service.js.map
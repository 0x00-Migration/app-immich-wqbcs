var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { isMetadataHidden } from "../dtos/auth.dto.js";
import { AssetVisibility, Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { requireElevatedPermission } from "../utils/access.js";
import { getMyPartnerIds } from "../utils/asset.util.js";
let TimelineService = class TimelineService extends BaseService {
    async getTimeBuckets(auth, dto) {
        await this.timeBucketChecks(auth, dto);
        const timeBucketOptions = await this.buildTimeBucketOptions(auth, dto);
        return await this.assetRepository.getTimeBuckets(timeBucketOptions, auth);
    }
    async getTimeBucket(auth, dto) {
        await this.timeBucketChecks(auth, dto);
        const timeBucketOptions = await this.buildTimeBucketOptions(auth, { ...dto });
        const bucket = await this.assetRepository.getTimeBucket(dto.timeBucket, timeBucketOptions, auth);
        return bucket.assets;
    }
    async buildTimeBucketOptions(auth, dto) {
        const { userId, ...options } = dto;
        let userIds;
        if (userId) {
            userIds = [userId];
            if (dto.withPartners) {
                const partnerIds = await getMyPartnerIds({
                    userId: auth.user.id,
                    repository: this.partnerRepository,
                    timelineEnabled: !options.personId || undefined,
                });
                userIds.push(...partnerIds);
            }
        }
        return { ...options, userIds };
    }
    async timeBucketChecks(auth, dto) {
        if (dto.visibility === AssetVisibility.Locked) {
            requireElevatedPermission(auth);
        }
        if (dto.albumId) {
            await this.requireAccess({ auth, permission: Permission.AlbumRead, ids: [dto.albumId] });
        }
        else {
            dto.userId ||= auth.user.id;
        }
        if (dto.userId) {
            await this.requireAccess({ auth, permission: Permission.TimelineRead, ids: [dto.userId] });
        }
        const includesOtherUsers = dto.withPartners || (dto.userId && dto.userId !== auth.user.id);
        if (includesOtherUsers) {
            dto.visibility ??= AssetVisibility.Timeline;
            if (dto.visibility !== AssetVisibility.Timeline || dto.isTrashed || dto.isFavorite !== undefined) {
                throw new BadRequestException('Only non-archived, non-trashed, non-favorited, non-locked assets can be requested for other users');
            }
        }
        if (dto.tagId) {
            await this.requireAccess({ auth, permission: Permission.TagRead, ids: [dto.tagId] });
        }
        if (isMetadataHidden(auth)) {
            dto.withCoordinates = false;
        }
    }
};
TimelineService = __decorate([
    Injectable()
], TimelineService);
export { TimelineService };
//# sourceMappingURL=timeline.service.js.map
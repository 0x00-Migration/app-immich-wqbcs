var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { SALT_ROUNDS } from "../constants.js";
import { mapStats } from "../dtos/asset.dto.js";
import { mapSession } from "../dtos/session.dto.js";
import { mapPreferences } from "../dtos/user-preferences.dto.js";
import { mapUserAdmin, } from "../dtos/user.dto.js";
import { JobName, UserMetadataKey, UserStatus } from "../enum.js";
import { BaseService } from "./base.service.js";
import { getCalendarHeatmap } from "./shared/user-methods.js";
import { findOrFail } from "../utils/misc.js";
import { getPreferences, getPreferencesPartial, mergePreferences } from "../utils/preferences.js";
let UserAdminService = class UserAdminService extends BaseService {
    async search(auth, dto) {
        const users = await this.userRepository.getList({
            id: dto.id,
            withDeleted: dto.withDeleted,
        });
        return users.map((user) => mapUserAdmin(user));
    }
    async create(dto) {
        const { notify, ...userDto } = dto;
        const config = await this.getConfig({ withCache: false });
        if (!config.oauth.enabled && !userDto.password) {
            throw new BadRequestException('password is required');
        }
        const user = await this.createUser(userDto);
        await this.eventRepository.emit('UserSignup', {
            notify: !!notify,
            id: user.id,
            password: userDto.password,
        });
        return mapUserAdmin(user);
    }
    async get(auth, id) {
        const user = await this.findOrFail(id, { withDeleted: true });
        return mapUserAdmin(user);
    }
    async update(auth, id, dto) {
        const user = await this.findOrFail(id, {});
        if (dto.isAdmin !== undefined && dto.isAdmin !== auth.user.isAdmin && auth.user.id === id) {
            throw new BadRequestException('Admin status can only be changed by another admin');
        }
        if (dto.quotaSizeInBytes && user.quotaSizeInBytes !== dto.quotaSizeInBytes) {
            await this.userRepository.syncUsage(id);
        }
        if (dto.email) {
            const duplicate = await this.userRepository.getByEmail(dto.email);
            if (duplicate && duplicate.id !== id) {
                this.logger.debug('Email already in use by another account');
                throw new BadRequestException('Email is not available');
            }
        }
        if (dto.storageLabel) {
            const duplicate = await this.userRepository.getByStorageLabel(dto.storageLabel);
            if (duplicate && duplicate.id !== id) {
                throw new BadRequestException('Storage label already in use by another account');
            }
        }
        if (dto.password) {
            dto.password = await this.cryptoRepository.hashBcrypt(dto.password, SALT_ROUNDS);
        }
        if (dto.pinCode) {
            dto.pinCode = await this.cryptoRepository.hashBcrypt(dto.pinCode, SALT_ROUNDS);
        }
        if (dto.storageLabel === '') {
            dto.storageLabel = null;
        }
        const updatedUser = await this.userRepository.update(id, { ...dto, updatedAt: new Date() });
        return mapUserAdmin(updatedUser);
    }
    async delete(auth, id, dto) {
        const { force } = dto;
        await this.findOrFail(id, {});
        if (auth.user.id === id) {
            throw new ForbiddenException('Cannot delete your own account');
        }
        await this.albumRepository.softDeleteAll(id);
        const status = force ? UserStatus.Removing : UserStatus.Deleted;
        const user = await this.userRepository.update(id, { status, deletedAt: new Date() });
        await this.eventRepository.emit('UserTrash', user);
        if (force) {
            await this.jobRepository.queue({ name: JobName.UserDelete, data: { id: user.id, force } });
        }
        return mapUserAdmin(user);
    }
    async restore(auth, id) {
        await this.findOrFail(id, { withDeleted: true });
        await this.albumRepository.restoreAll(id);
        const user = await this.userRepository.restore(id);
        await this.eventRepository.emit('UserRestore', user);
        return mapUserAdmin(user);
    }
    async getCalendarHeatmap(auth, id, dto) {
        await this.findOrFail(id, { withDeleted: false });
        return getCalendarHeatmap(id, dto, { asset: this.assetRepository });
    }
    async getSessions(auth, id) {
        const sessions = await this.sessionRepository.getByUserId(id);
        return sessions.map((session) => mapSession(session));
    }
    async getStatistics(auth, id, dto) {
        const stats = await this.assetRepository.getStatistics(id, dto);
        return mapStats(stats);
    }
    async getPreferences(auth, id) {
        await this.findOrFail(id, { withDeleted: true });
        const metadata = await this.userRepository.getMetadata(id);
        return mapPreferences(getPreferences(metadata));
    }
    async updatePreferences(auth, id, dto) {
        await this.findOrFail(id, { withDeleted: false });
        const metadata = await this.userRepository.getMetadata(id);
        const newPreferences = mergePreferences(getPreferences(metadata), dto);
        await this.userRepository.upsertMetadata(id, {
            key: UserMetadataKey.Preferences,
            value: getPreferencesPartial(newPreferences),
        });
        return mapPreferences(newPreferences);
    }
    findOrFail(id, options) {
        return findOrFail(() => this.userRepository.get(id, options), 'User');
    }
};
UserAdminService = __decorate([
    Injectable()
], UserAdminService);
export { UserAdminService };
//# sourceMappingURL=user-admin.service.js.map
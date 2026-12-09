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
import { DateTime } from 'luxon';
import { OnEvent, OnJob } from "../decorators.js";
import { mapSession, } from "../dtos/session.dto.js";
import { JobName, JobStatus, Permission, QueueName } from "../enum.js";
import { BaseService } from "./base.service.js";
let SessionService = class SessionService extends BaseService {
    async handleCleanup() {
        const sessions = await this.sessionRepository.cleanup();
        for (const session of sessions) {
            this.logger.verbose(`Deleted expired session token: ${session.deviceOS}/${session.deviceType}`);
        }
        this.logger.log(`Deleted ${sessions.length} expired session tokens`);
        return JobStatus.Success;
    }
    async create(auth, dto) {
        if (!auth.session) {
            throw new BadRequestException('This endpoint can only be used with a session token');
        }
        const token = this.cryptoRepository.randomBytesAsText(32);
        const hashed = this.cryptoRepository.hashSha256(token);
        const session = await this.sessionRepository.create({
            parentId: auth.session.id,
            userId: auth.user.id,
            expiresAt: dto.duration ? DateTime.now().plus({ seconds: dto.duration }).toJSDate() : null,
            deviceType: dto.deviceType,
            deviceOS: dto.deviceOS,
            token: hashed,
        });
        return { ...mapSession(session), token };
    }
    async getAll(auth) {
        const sessions = await this.sessionRepository.getByUserId(auth.user.id);
        return sessions.map((session) => mapSession(session, auth.session?.id));
    }
    async update(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.SessionUpdate, ids: [id] });
        if (Object.values(dto).filter((prop) => prop !== undefined).length === 0) {
            throw new BadRequestException('No fields to update');
        }
        const session = await this.sessionRepository.update(id, {
            isPendingSyncReset: dto.isPendingSyncReset,
        });
        return mapSession(session);
    }
    async delete(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AuthDeviceDelete, ids: [id] });
        await this.sessionRepository.delete(id);
    }
    async deleteAll(auth) {
        const userId = auth.user.id;
        const currentSessionId = auth.session?.id;
        await this.sessionRepository.invalidateAll({ userId, excludeId: currentSessionId });
    }
    async lock(auth, id) {
        await this.requireAccess({ auth, permission: Permission.SessionLock, ids: [id] });
        await this.sessionRepository.update(id, { pinExpiresAt: null });
    }
    async onAuthChangePassword({ userId, currentSessionId }) {
        await this.sessionRepository.invalidateAll({ userId, excludeId: currentSessionId });
    }
};
__decorate([
    OnJob({ name: JobName.SessionCleanup, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SessionService.prototype, "handleCleanup", null);
__decorate([
    OnEvent({ name: 'AuthChangePassword' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SessionService.prototype, "onAuthChangePassword", null);
SessionService = __decorate([
    Injectable()
], SessionService);
export { SessionService };
//# sourceMappingURL=session.service.js.map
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
import { DateTime } from 'luxon';
import { SemVer, diff, intersects, lt } from 'semver';
import { serverVersion } from "../constants.js";
import { OnEvent, OnJob } from "../decorators.js";
import { ServerVersionResponseDto } from "../dtos/server.dto.js";
import { CronJob, DatabaseLock, ImmichWorker, JobName, JobStatus, QueueName, ReleaseChannel, SystemMetadataKey, } from "../enum.js";
import { BaseService } from "./base.service.js";
import { handlePromiseError } from "../utils/misc.js";
const asNotification = (channel, { checkedAt, releaseVersion }) => {
    return {
        isAvailable: intersects(`>${serverVersion}`, releaseVersion, {
            includePrerelease: channel === ReleaseChannel.ReleaseCandidate,
        }),
        checkedAt,
        serverVersion: ServerVersionResponseDto.fromSemVer(serverVersion),
        releaseVersion: ServerVersionResponseDto.fromSemVer(new SemVer(releaseVersion)),
        type: diff(serverVersion, releaseVersion),
    };
};
let VersionService = class VersionService extends BaseService {
    async onBootstrap() {
        const hasLock = await this.databaseRepository.tryLock(DatabaseLock.VersionCheck);
        if (hasLock) {
            await this.handleVersionCheck();
            const randomMinute = Math.floor(Math.random() * 60);
            const expression = `${randomMinute} * * * *`;
            this.logger.debug(`Scheduling version check for cron ${expression}`);
            this.cronRepository.create({
                name: CronJob.VersionCheck,
                expression,
                onTick: () => handlePromiseError(this.handleQueueVersionCheck(), this.logger),
            });
        }
        await this.databaseRepository.withLock(DatabaseLock.VersionHistory, async () => {
            const previous = await this.versionRepository.getLatest();
            const current = serverVersion.toString();
            if (!previous) {
                await this.versionRepository.create({ version: current });
                return;
            }
            if (previous.version === current) {
                return;
            }
            const previousVersion = new SemVer(previous.version);
            this.logger.log(`Adding ${current} to upgrade history`);
            await this.versionRepository.create({ version: current });
            const isNeedsNewMemories = lt(previousVersion, '1.129.0');
            if (isNeedsNewMemories) {
                await this.jobRepository.queue({ name: JobName.MemoryGenerate });
            }
        });
    }
    getVersion() {
        return ServerVersionResponseDto.fromSemVer(serverVersion);
    }
    getVersionHistory() {
        return this.versionRepository.getAll();
    }
    async onConfigUpdate({ oldConfig, newConfig }) {
        if (!oldConfig.newVersionCheck.enabled && newConfig.newVersionCheck.enabled) {
            await this.handleQueueVersionCheck();
        }
    }
    async handleQueueVersionCheck() {
        await this.jobRepository.queue({ name: JobName.VersionCheck, data: {} });
    }
    async handleVersionCheck() {
        try {
            if (!this.configRepository.isProduction()) {
                return JobStatus.Skipped;
            }
            this.logger.debug('Running version check');
            const { newVersionCheck } = await this.getConfig({ withCache: true });
            if (!newVersionCheck.enabled) {
                return JobStatus.Skipped;
            }
            const versionCheck = await this.systemMetadataRepository.get(SystemMetadataKey.VersionCheckState);
            if (versionCheck?.checkedAt) {
                const lastUpdate = DateTime.fromISO(versionCheck.checkedAt);
                const elapsedTime = DateTime.now().diff(lastUpdate).as('seconds');
                if (elapsedTime < 50) {
                    return JobStatus.Skipped;
                }
            }
            const { version: releaseVersion, published_at: publishedAt } = await this.serverInfoRepository.getLatestRelease(newVersionCheck.channel);
            const metadata = { checkedAt: DateTime.utc().toISO(), releaseVersion };
            await this.systemMetadataRepository.set(SystemMetadataKey.VersionCheckState, metadata);
            if (intersects(`>${serverVersion}`, releaseVersion, {
                includePrerelease: newVersionCheck.channel === ReleaseChannel.ReleaseCandidate,
            })) {
                this.logger.log(`Found ${releaseVersion}, released at ${new Date(publishedAt).toLocaleString()}`);
                this.websocketRepository.clientBroadcast('on_new_release', asNotification(newVersionCheck.channel, metadata));
            }
        }
        catch (error) {
            this.logger.warn(`Unable to run version check: ${error}\n${error?.stack}`);
            return JobStatus.Failed;
        }
        return JobStatus.Success;
    }
    async onWebsocketConnection({ userId }) {
        this.websocketRepository.clientSend('on_server_version', userId, ServerVersionResponseDto.fromSemVer(serverVersion));
        const { newVersionCheck } = await this.getConfig({ withCache: true });
        if (!newVersionCheck.enabled) {
            return;
        }
        const metadata = await this.systemMetadataRepository.get(SystemMetadataKey.VersionCheckState);
        if (metadata) {
            this.websocketRepository.clientSend('on_new_release', userId, asNotification(newVersionCheck.channel, metadata));
        }
    }
};
__decorate([
    OnEvent({ name: 'AppBootstrap', workers: [ImmichWorker.Microservices] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VersionService.prototype, "onBootstrap", null);
__decorate([
    OnEvent({ name: 'ConfigUpdate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VersionService.prototype, "onConfigUpdate", null);
__decorate([
    OnJob({ name: JobName.VersionCheck, queue: QueueName.BackgroundTask }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VersionService.prototype, "handleVersionCheck", null);
__decorate([
    OnEvent({ name: 'WebsocketConnect' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VersionService.prototype, "onWebsocketConnection", null);
VersionService = __decorate([
    Injectable()
], VersionService);
export { VersionService };
//# sourceMappingURL=version.service.js.map
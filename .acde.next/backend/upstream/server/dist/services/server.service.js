var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { serverVersion } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { OnEvent } from "../decorators.js";
import { ServerStatsResponseDto, ServerStorageResponseDto, UsageByUserDto, } from "../dtos/server.dto.js";
import { StorageFolder, SystemMetadataKey } from "../enum.js";
import { BaseService } from "./base.service.js";
import { asHumanReadable } from "../utils/bytes.js";
import { mimeTypes } from "../utils/mime-types.js";
import { isDuplicateDetectionEnabled, isFacialRecognitionEnabled, isOcrEnabled, isSmartSearchEnabled, } from "../utils/misc.js";
let ServerService = class ServerService extends BaseService {
    async onBootstrap() {
        const featureFlags = await this.getFeatures();
        if (featureFlags.configFile) {
            await this.systemMetadataRepository.set(SystemMetadataKey.AdminOnboarding, {
                isOnboarded: true,
            });
        }
        this.logger.log(`Feature Flags: ${JSON.stringify(await this.getFeatures())}`);
    }
    async getAboutInfo() {
        const version = `v${serverVersion.toString()}`;
        const { buildMetadata } = this.configRepository.getEnv();
        const buildVersions = await this.serverInfoRepository.getBuildVersions();
        const licensed = await this.systemMetadataRepository.get(SystemMetadataKey.License);
        return {
            version,
            versionUrl: `https://github.com/immich-app/immich/releases/tag/${version}`,
            licensed: !!licensed,
            ...buildMetadata,
            ...buildVersions,
        };
    }
    getApkLinks() {
        const baseUrl = `https://github.com/immich-app/immich/releases/download/v${serverVersion.toString()}`;
        return {
            arm64v8a: `${baseUrl}/app-arm64-v8a-release.apk`,
            armeabiv7a: `${baseUrl}/app-armeabi-v7a-release.apk`,
            universal: `${baseUrl}/app-release.apk`,
            x86_64: `${baseUrl}/app-x86_64-release.apk`,
        };
    }
    async getStorage() {
        const libraryBase = StorageCore.getBaseFolder(StorageFolder.Library);
        const diskInfo = await this.storageRepository.checkDiskUsage(libraryBase);
        const usagePercentage = (((diskInfo.total - diskInfo.free) / diskInfo.total) * 100).toFixed(2);
        const serverInfo = new ServerStorageResponseDto();
        serverInfo.diskAvailable = asHumanReadable(diskInfo.available);
        serverInfo.diskSize = asHumanReadable(diskInfo.total);
        serverInfo.diskUse = asHumanReadable(diskInfo.total - diskInfo.free);
        serverInfo.diskAvailableRaw = diskInfo.available;
        serverInfo.diskSizeRaw = diskInfo.total;
        serverInfo.diskUseRaw = diskInfo.total - diskInfo.free;
        serverInfo.diskUsagePercentage = Number(usagePercentage);
        return serverInfo;
    }
    ping() {
        return { res: 'pong' };
    }
    async getFeatures() {
        const { reverseGeocoding, metadata, map, backup, machineLearning, trash, oauth, passwordLogin, notifications, ffmpeg, } = await this.getConfig({ withCache: false });
        const { configFile } = this.configRepository.getEnv();
        return {
            smartSearch: isSmartSearchEnabled(machineLearning),
            facialRecognition: isFacialRecognitionEnabled(machineLearning),
            duplicateDetection: isDuplicateDetectionEnabled(machineLearning),
            map: map.enabled,
            backups: !!backup.beta,
            reverseGeocoding: reverseGeocoding.enabled,
            importFaces: metadata.faces.import,
            sidecar: true,
            search: true,
            trash: trash.enabled,
            oauth: oauth.enabled,
            oauthAutoLaunch: oauth.autoLaunch,
            ocr: isOcrEnabled(machineLearning),
            passwordLogin: passwordLogin.enabled,
            configFile: !!configFile,
            email: notifications.smtp.enabled,
            realtimeTranscoding: ffmpeg.realtime.enabled,
        };
    }
    async getSystemConfig() {
        const config = await this.getConfig({ withCache: false });
        const isInitialized = !(await this.isSetupAvailable());
        const onboarding = await this.systemMetadataRepository.get(SystemMetadataKey.AdminOnboarding);
        return {
            loginPageMessage: config.server.loginPageMessage,
            trashDays: config.trash.days,
            userDeleteDelay: config.user.deleteDelay,
            oauthButtonText: config.oauth.buttonText,
            oauthAccountManagementUrl: config.oauth.accountManagementUrl,
            isInitialized,
            isOnboarded: onboarding?.isOnboarded || false,
            externalDomain: config.server.externalDomain,
            publicUsers: config.server.publicUsers,
            mapDarkStyleUrl: config.map.darkStyle,
            mapLightStyleUrl: config.map.lightStyle,
            maintenanceMode: false,
            minFaces: config.machineLearning.facialRecognition.minFaces,
        };
    }
    async getStatistics() {
        const userStats = await this.userRepository.getUserStats();
        const serverStats = new ServerStatsResponseDto();
        serverStats.photos ??= 0;
        serverStats.videos ??= 0;
        serverStats.usage ??= 0;
        serverStats.usagePhotos ??= 0;
        serverStats.usageVideos ??= 0;
        serverStats.usageByUser ??= [];
        for (const user of userStats) {
            const usage = new UsageByUserDto();
            usage.userId = user.userId;
            usage.userName = user.userName;
            usage.photos = user.photos;
            usage.videos = user.videos;
            usage.usage = user.usage;
            usage.usagePhotos = user.usagePhotos;
            usage.usageVideos = user.usageVideos;
            usage.quotaSizeInBytes = user.quotaSizeInBytes;
            serverStats.photos += usage.photos;
            serverStats.videos += usage.videos;
            serverStats.usage += usage.usage;
            serverStats.usagePhotos += usage.usagePhotos;
            serverStats.usageVideos += usage.usageVideos;
            serverStats.usageByUser.push(usage);
        }
        return serverStats;
    }
    getSupportedMediaTypes() {
        return {
            video: Object.keys(mimeTypes.video),
            image: Object.keys(mimeTypes.image),
            sidecar: Object.keys(mimeTypes.sidecar),
        };
    }
    async deleteLicense() {
        await this.systemMetadataRepository.delete(SystemMetadataKey.License);
    }
    async getLicense() {
        const license = await this.systemMetadataRepository.get(SystemMetadataKey.License);
        if (!license) {
            throw new NotFoundException();
        }
        return license;
    }
    async setLicense(dto) {
        if (!dto.licenseKey.startsWith('IMSV-')) {
            throw new BadRequestException('Invalid license key');
        }
        const { licensePublicKey } = this.configRepository.getEnv();
        const isLicenseValid = this.cryptoRepository.verifySha256(dto.licenseKey, dto.activationKey, licensePublicKey.server);
        if (!isLicenseValid) {
            throw new BadRequestException('Invalid license key');
        }
        const licenseData = { ...dto, activatedAt: new Date() };
        await this.systemMetadataRepository.set(SystemMetadataKey.License, licenseData);
        return licenseData;
    }
};
__decorate([
    OnEvent({ name: 'AppBootstrap' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServerService.prototype, "onBootstrap", null);
ServerService = __decorate([
    Injectable()
], ServerService);
export { ServerService };
//# sourceMappingURL=server.service.js.map
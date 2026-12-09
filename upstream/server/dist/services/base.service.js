var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var BaseService_1;
import { BadRequestException, Injectable } from '@nestjs/common';
import sanitize from 'sanitize-filename';
import { SALT_ROUNDS } from "../constants.js";
import { StorageCore } from "../cores/storage.core.js";
import { mapLoginResponse } from "../dtos/auth.dto.js";
import { AccessRepository } from "../repositories/access.repository.js";
import { ActivityRepository } from "../repositories/activity.repository.js";
import { AlbumUserRepository } from "../repositories/album-user.repository.js";
import { AlbumRepository } from "../repositories/album.repository.js";
import { ApiKeyRepository } from "../repositories/api-key.repository.js";
import { AppRepository } from "../repositories/app.repository.js";
import { AssetEditRepository } from "../repositories/asset-edit.repository.js";
import { AssetFileRepository } from "../repositories/asset-file.repository.js";
import { AssetJobRepository } from "../repositories/asset-job.repository.js";
import { AssetRepository } from "../repositories/asset.repository.js";
import { AuthChallengeRepository } from "../repositories/auth-challenge.repository.js";
import { ClusterGroupRepository } from "../repositories/cluster-group.repository.js";
import { ConfigRepository } from "../repositories/config.repository.js";
import { CronRepository } from "../repositories/cron.repository.js";
import { CryptoRepository } from "../repositories/crypto.repository.js";
import { DatabaseRepository } from "../repositories/database.repository.js";
import { DownloadRepository } from "../repositories/download.repository.js";
import { DuplicateRepository } from "../repositories/duplicate.repository.js";
import { EmailRepository } from "../repositories/email.repository.js";
import { EventRepository } from "../repositories/event.repository.js";
import { IntegrityRepository } from "../repositories/integrity.repository.js";
import { JobRepository } from "../repositories/job.repository.js";
import { LibraryRepository } from "../repositories/library.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { MachineLearningRepository } from "../repositories/machine-learning.repository.js";
import { MapRepository } from "../repositories/map.repository.js";
import { MediaRepository } from "../repositories/media.repository.js";
import { MemoryRepository } from "../repositories/memory.repository.js";
import { MetadataRepository } from "../repositories/metadata.repository.js";
import { MoveRepository } from "../repositories/move.repository.js";
import { NotificationRepository } from "../repositories/notification.repository.js";
import { OAuthRepository } from "../repositories/oauth.repository.js";
import { OcrRepository } from "../repositories/ocr.repository.js";
import { PartnerRepository } from "../repositories/partner.repository.js";
import { PasskeyRepository } from "../repositories/passkey.repository.js";
import { PersonUserRepository } from "../repositories/person-user.repository.js";
import { PersonRepository } from "../repositories/person.repository.js";
import { PluginRepository } from "../repositories/plugin.repository.js";
import { ProcessRepository } from "../repositories/process.repository.js";
import { SearchRepository } from "../repositories/search.repository.js";
import { ServerInfoRepository } from "../repositories/server-info.repository.js";
import { SessionRepository } from "../repositories/session.repository.js";
import { SharedLinkAssetRepository } from "../repositories/shared-link-asset.repository.js";
import { SharedLinkRepository } from "../repositories/shared-link.repository.js";
import { StackRepository } from "../repositories/stack.repository.js";
import { StorageRepository } from "../repositories/storage.repository.js";
import { SyncCheckpointRepository } from "../repositories/sync-checkpoint.repository.js";
import { SyncRepository } from "../repositories/sync.repository.js";
import { SystemMetadataRepository } from "../repositories/system-metadata.repository.js";
import { TagRepository } from "../repositories/tag.repository.js";
import { TelemetryRepository } from "../repositories/telemetry.repository.js";
import { TrashRepository } from "../repositories/trash.repository.js";
import { UserRepository } from "../repositories/user.repository.js";
import { VersionHistoryRepository } from "../repositories/version-history.repository.js";
import { VideoStreamRepository } from "../repositories/video-stream.repository.js";
import { ViewRepository } from "../repositories/view-repository.js";
import { WebAuthnRepository } from "../repositories/webauthn.repository.js";
import { WebsocketRepository } from "../repositories/websocket.repository.js";
import { WorkflowRepository } from "../repositories/workflow.repository.js";
import { checkAccess, checkPersonAccess, requireAccess, requirePersonAccess, } from "../utils/access.js";
import { getConfig, updateConfig } from "../utils/config.js";
export const BASE_SERVICE_DEPENDENCIES = [
    LoggingRepository,
    AccessRepository,
    ActivityRepository,
    AlbumRepository,
    AlbumUserRepository,
    ApiKeyRepository,
    AppRepository,
    AssetRepository,
    AssetEditRepository,
    AssetFileRepository,
    AssetJobRepository,
    AuthChallengeRepository,
    ClusterGroupRepository,
    ConfigRepository,
    CronRepository,
    CryptoRepository,
    DatabaseRepository,
    DownloadRepository,
    DuplicateRepository,
    EmailRepository,
    EventRepository,
    IntegrityRepository,
    JobRepository,
    LibraryRepository,
    MachineLearningRepository,
    MapRepository,
    MediaRepository,
    MemoryRepository,
    MetadataRepository,
    MoveRepository,
    NotificationRepository,
    OAuthRepository,
    OcrRepository,
    PartnerRepository,
    PasskeyRepository,
    PersonRepository,
    PersonUserRepository,
    PluginRepository,
    ProcessRepository,
    SearchRepository,
    ServerInfoRepository,
    SessionRepository,
    SharedLinkRepository,
    SharedLinkAssetRepository,
    StackRepository,
    StorageRepository,
    SyncRepository,
    SyncCheckpointRepository,
    SystemMetadataRepository,
    TagRepository,
    TelemetryRepository,
    TrashRepository,
    UserRepository,
    VersionHistoryRepository,
    VideoStreamRepository,
    ViewRepository,
    WebAuthnRepository,
    WebsocketRepository,
    WorkflowRepository,
];
let BaseService = BaseService_1 = class BaseService {
    logger;
    accessRepository;
    activityRepository;
    albumRepository;
    albumUserRepository;
    apiKeyRepository;
    appRepository;
    assetRepository;
    assetEditRepository;
    assetFileRepository;
    assetJobRepository;
    authChallengeRepository;
    clusterGroupRepository;
    configRepository;
    cronRepository;
    cryptoRepository;
    databaseRepository;
    downloadRepository;
    duplicateRepository;
    emailRepository;
    eventRepository;
    integrityRepository;
    jobRepository;
    libraryRepository;
    machineLearningRepository;
    mapRepository;
    mediaRepository;
    memoryRepository;
    metadataRepository;
    moveRepository;
    notificationRepository;
    oauthRepository;
    ocrRepository;
    partnerRepository;
    passkeyRepository;
    personRepository;
    personUserRepository;
    pluginRepository;
    processRepository;
    searchRepository;
    serverInfoRepository;
    sessionRepository;
    sharedLinkRepository;
    sharedLinkAssetRepository;
    stackRepository;
    storageRepository;
    syncRepository;
    syncCheckpointRepository;
    systemMetadataRepository;
    tagRepository;
    telemetryRepository;
    trashRepository;
    userRepository;
    versionRepository;
    videoStreamRepository;
    viewRepository;
    webAuthnRepository;
    websocketRepository;
    workflowRepository;
    storageCore;
    constructor(logger, accessRepository, activityRepository, albumRepository, albumUserRepository, apiKeyRepository, appRepository, assetRepository, assetEditRepository, assetFileRepository, assetJobRepository, authChallengeRepository, clusterGroupRepository, configRepository, cronRepository, cryptoRepository, databaseRepository, downloadRepository, duplicateRepository, emailRepository, eventRepository, integrityRepository, jobRepository, libraryRepository, machineLearningRepository, mapRepository, mediaRepository, memoryRepository, metadataRepository, moveRepository, notificationRepository, oauthRepository, ocrRepository, partnerRepository, passkeyRepository, personRepository, personUserRepository, pluginRepository, processRepository, searchRepository, serverInfoRepository, sessionRepository, sharedLinkRepository, sharedLinkAssetRepository, stackRepository, storageRepository, syncRepository, syncCheckpointRepository, systemMetadataRepository, tagRepository, telemetryRepository, trashRepository, userRepository, versionRepository, videoStreamRepository, viewRepository, webAuthnRepository, websocketRepository, workflowRepository) {
        this.logger = logger;
        this.accessRepository = accessRepository;
        this.activityRepository = activityRepository;
        this.albumRepository = albumRepository;
        this.albumUserRepository = albumUserRepository;
        this.apiKeyRepository = apiKeyRepository;
        this.appRepository = appRepository;
        this.assetRepository = assetRepository;
        this.assetEditRepository = assetEditRepository;
        this.assetFileRepository = assetFileRepository;
        this.assetJobRepository = assetJobRepository;
        this.authChallengeRepository = authChallengeRepository;
        this.clusterGroupRepository = clusterGroupRepository;
        this.configRepository = configRepository;
        this.cronRepository = cronRepository;
        this.cryptoRepository = cryptoRepository;
        this.databaseRepository = databaseRepository;
        this.downloadRepository = downloadRepository;
        this.duplicateRepository = duplicateRepository;
        this.emailRepository = emailRepository;
        this.eventRepository = eventRepository;
        this.integrityRepository = integrityRepository;
        this.jobRepository = jobRepository;
        this.libraryRepository = libraryRepository;
        this.machineLearningRepository = machineLearningRepository;
        this.mapRepository = mapRepository;
        this.mediaRepository = mediaRepository;
        this.memoryRepository = memoryRepository;
        this.metadataRepository = metadataRepository;
        this.moveRepository = moveRepository;
        this.notificationRepository = notificationRepository;
        this.oauthRepository = oauthRepository;
        this.ocrRepository = ocrRepository;
        this.partnerRepository = partnerRepository;
        this.passkeyRepository = passkeyRepository;
        this.personRepository = personRepository;
        this.personUserRepository = personUserRepository;
        this.pluginRepository = pluginRepository;
        this.processRepository = processRepository;
        this.searchRepository = searchRepository;
        this.serverInfoRepository = serverInfoRepository;
        this.sessionRepository = sessionRepository;
        this.sharedLinkRepository = sharedLinkRepository;
        this.sharedLinkAssetRepository = sharedLinkAssetRepository;
        this.stackRepository = stackRepository;
        this.storageRepository = storageRepository;
        this.syncRepository = syncRepository;
        this.syncCheckpointRepository = syncCheckpointRepository;
        this.systemMetadataRepository = systemMetadataRepository;
        this.tagRepository = tagRepository;
        this.telemetryRepository = telemetryRepository;
        this.trashRepository = trashRepository;
        this.userRepository = userRepository;
        this.versionRepository = versionRepository;
        this.videoStreamRepository = videoStreamRepository;
        this.viewRepository = viewRepository;
        this.webAuthnRepository = webAuthnRepository;
        this.websocketRepository = websocketRepository;
        this.workflowRepository = workflowRepository;
        this.logger.setContext(this.constructor.name);
        this.storageCore = StorageCore.create(assetRepository, configRepository, cryptoRepository, moveRepository, personRepository, storageRepository, systemMetadataRepository, this.logger);
    }
    static create(Service, ctx) {
        const service = new Service(LoggingRepository.create(), ctx.accessRepository, ctx.activityRepository, ctx.albumRepository, ctx.albumUserRepository, ctx.apiKeyRepository, ctx.appRepository, ctx.assetRepository, ctx.assetEditRepository, ctx.assetFileRepository, ctx.assetJobRepository, ctx.authChallengeRepository, ctx.clusterGroupRepository, ctx.configRepository, ctx.cronRepository, ctx.cryptoRepository, ctx.databaseRepository, ctx.downloadRepository, ctx.duplicateRepository, ctx.emailRepository, ctx.eventRepository, ctx.integrityRepository, ctx.jobRepository, ctx.libraryRepository, ctx.machineLearningRepository, ctx.mapRepository, ctx.mediaRepository, ctx.memoryRepository, ctx.metadataRepository, ctx.moveRepository, ctx.notificationRepository, ctx.oauthRepository, ctx.ocrRepository, ctx.partnerRepository, ctx.passkeyRepository, ctx.personRepository, ctx.personUserRepository, ctx.pluginRepository, ctx.processRepository, ctx.searchRepository, ctx.serverInfoRepository, ctx.sessionRepository, ctx.sharedLinkRepository, ctx.sharedLinkAssetRepository, ctx.stackRepository, ctx.storageRepository, ctx.syncRepository, ctx.syncCheckpointRepository, ctx.systemMetadataRepository, ctx.tagRepository, ctx.telemetryRepository, ctx.trashRepository, ctx.userRepository, ctx.versionRepository, ctx.videoStreamRepository, ctx.viewRepository, ctx.webAuthnRepository, ctx.websocketRepository, ctx.workflowRepository);
        service.logger.setContext(BaseService_1.name);
        return service;
    }
    get worker() {
        return this.configRepository.getWorker();
    }
    get configRepos() {
        return {
            configRepo: this.configRepository,
            metadataRepo: this.systemMetadataRepository,
            logger: this.logger,
        };
    }
    getConfig(options) {
        return getConfig(this.configRepos, options);
    }
    updateConfig(newConfig) {
        return updateConfig(this.configRepos, newConfig);
    }
    requireAccess(request) {
        return requireAccess(this.accessRepository, request);
    }
    checkAccess(request) {
        return checkAccess(this.accessRepository, request);
    }
    requirePersonAccess(request) {
        return requirePersonAccess(this.accessRepository, request);
    }
    checkPersonAccess(request) {
        return checkPersonAccess(this.accessRepository, request);
    }
    async isSetupAvailable() {
        const { setup } = this.configRepository.getEnv();
        return setup.allow && !(await this.userRepository.hasAdmin());
    }
    async requireSetupAvailable() {
        if (!(await this.isSetupAvailable())) {
            throw new BadRequestException('Admin setup is not available');
        }
    }
    async createUser(dto) {
        const exists = await this.userRepository.getByEmail(dto.email);
        if (exists) {
            this.logger.debug('User creation rejected: user already exists');
            throw new BadRequestException('Email is not available');
        }
        if (!dto.isAdmin) {
            const localAdmin = await this.userRepository.getAdmin();
            if (!localAdmin) {
                throw new BadRequestException('The first registered account must the administrator.');
            }
        }
        const payload = { ...dto };
        if (payload.password) {
            payload.password = await this.cryptoRepository.hashBcrypt(payload.password, SALT_ROUNDS);
        }
        if (payload.storageLabel) {
            payload.storageLabel = sanitize(payload.storageLabel);
        }
        const clusterGroup = await this.clusterGroupRepository.create();
        const user = await this.userRepository.create({ ...payload, clusterGroupId: clusterGroup.id });
        await this.eventRepository.emit('UserCreate', user);
        return user;
    }
    async createLoginResponse(user, loginDetails, oauthSid, oauthBearerToken) {
        const token = this.cryptoRepository.randomBytesAsText(32);
        const hashed = this.cryptoRepository.hashSha256(token);
        await this.sessionRepository.create({
            token: hashed,
            deviceOS: loginDetails.deviceOS,
            deviceType: loginDetails.deviceType,
            appVersion: loginDetails.appVersion,
            userId: user.id,
            oauthSid: oauthSid ?? null,
            oauthBearerToken: oauthBearerToken ?? null,
        });
        return mapLoginResponse(user, token);
    }
};
BaseService = BaseService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository,
        AccessRepository,
        ActivityRepository,
        AlbumRepository,
        AlbumUserRepository,
        ApiKeyRepository,
        AppRepository,
        AssetRepository,
        AssetEditRepository,
        AssetFileRepository,
        AssetJobRepository,
        AuthChallengeRepository,
        ClusterGroupRepository,
        ConfigRepository,
        CronRepository,
        CryptoRepository,
        DatabaseRepository,
        DownloadRepository,
        DuplicateRepository,
        EmailRepository,
        EventRepository,
        IntegrityRepository,
        JobRepository,
        LibraryRepository,
        MachineLearningRepository,
        MapRepository,
        MediaRepository,
        MemoryRepository,
        MetadataRepository,
        MoveRepository,
        NotificationRepository,
        OAuthRepository,
        OcrRepository,
        PartnerRepository,
        PasskeyRepository,
        PersonRepository,
        PersonUserRepository,
        PluginRepository,
        ProcessRepository,
        SearchRepository,
        ServerInfoRepository,
        SessionRepository,
        SharedLinkRepository,
        SharedLinkAssetRepository,
        StackRepository,
        StorageRepository,
        SyncRepository,
        SyncCheckpointRepository,
        SystemMetadataRepository,
        TagRepository,
        TelemetryRepository,
        TrashRepository,
        UserRepository,
        VersionHistoryRepository,
        VideoStreamRepository,
        ViewRepository,
        WebAuthnRepository,
        WebsocketRepository,
        WorkflowRepository])
], BaseService);
export { BaseService };
//# sourceMappingURL=base.service.js.map
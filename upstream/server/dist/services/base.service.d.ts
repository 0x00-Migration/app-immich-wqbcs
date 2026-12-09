import { Insertable } from 'kysely';
import { StorageCore } from "../cores/storage.core.js";
import { UserAdmin } from "../database.js";
import { SystemConfig } from "../dtos/config.dto.js";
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
import { UserTable } from "../schema/tables/user.table.js";
import type { LoginDetails } from "./auth.service.js";
import type { ClassConstructor } from "../types.js";
import { AccessPersonRequest, AccessRequest } from "../utils/access.js";
export declare const BASE_SERVICE_DEPENDENCIES: readonly [typeof LoggingRepository, typeof AccessRepository, typeof ActivityRepository, typeof AlbumRepository, typeof AlbumUserRepository, typeof ApiKeyRepository, typeof AppRepository, typeof AssetRepository, typeof AssetEditRepository, typeof AssetFileRepository, typeof AssetJobRepository, typeof AuthChallengeRepository, typeof ClusterGroupRepository, typeof ConfigRepository, typeof CronRepository, typeof CryptoRepository, typeof DatabaseRepository, typeof DownloadRepository, typeof DuplicateRepository, typeof EmailRepository, typeof EventRepository, typeof IntegrityRepository, typeof JobRepository, typeof LibraryRepository, typeof MachineLearningRepository, typeof MapRepository, typeof MediaRepository, typeof MemoryRepository, typeof MetadataRepository, typeof MoveRepository, typeof NotificationRepository, typeof OAuthRepository, typeof OcrRepository, typeof PartnerRepository, typeof PasskeyRepository, typeof PersonRepository, typeof PersonUserRepository, typeof PluginRepository, typeof ProcessRepository, typeof SearchRepository, typeof ServerInfoRepository, typeof SessionRepository, typeof SharedLinkRepository, typeof SharedLinkAssetRepository, typeof StackRepository, typeof StorageRepository, typeof SyncRepository, typeof SyncCheckpointRepository, typeof SystemMetadataRepository, typeof TagRepository, typeof TelemetryRepository, typeof TrashRepository, typeof UserRepository, typeof VersionHistoryRepository, typeof VideoStreamRepository, typeof ViewRepository, typeof WebAuthnRepository, typeof WebsocketRepository, typeof WorkflowRepository];
export declare class BaseService {
    protected logger: LoggingRepository;
    protected accessRepository: AccessRepository;
    protected activityRepository: ActivityRepository;
    protected albumRepository: AlbumRepository;
    protected albumUserRepository: AlbumUserRepository;
    protected apiKeyRepository: ApiKeyRepository;
    protected appRepository: AppRepository;
    protected assetRepository: AssetRepository;
    protected assetEditRepository: AssetEditRepository;
    protected assetFileRepository: AssetFileRepository;
    protected assetJobRepository: AssetJobRepository;
    protected authChallengeRepository: AuthChallengeRepository;
    protected clusterGroupRepository: ClusterGroupRepository;
    protected configRepository: ConfigRepository;
    protected cronRepository: CronRepository;
    protected cryptoRepository: CryptoRepository;
    protected databaseRepository: DatabaseRepository;
    protected downloadRepository: DownloadRepository;
    protected duplicateRepository: DuplicateRepository;
    protected emailRepository: EmailRepository;
    protected eventRepository: EventRepository;
    protected integrityRepository: IntegrityRepository;
    protected jobRepository: JobRepository;
    protected libraryRepository: LibraryRepository;
    protected machineLearningRepository: MachineLearningRepository;
    protected mapRepository: MapRepository;
    protected mediaRepository: MediaRepository;
    protected memoryRepository: MemoryRepository;
    protected metadataRepository: MetadataRepository;
    protected moveRepository: MoveRepository;
    protected notificationRepository: NotificationRepository;
    protected oauthRepository: OAuthRepository;
    protected ocrRepository: OcrRepository;
    protected partnerRepository: PartnerRepository;
    protected passkeyRepository: PasskeyRepository;
    protected personRepository: PersonRepository;
    protected personUserRepository: PersonUserRepository;
    protected pluginRepository: PluginRepository;
    protected processRepository: ProcessRepository;
    protected searchRepository: SearchRepository;
    protected serverInfoRepository: ServerInfoRepository;
    protected sessionRepository: SessionRepository;
    protected sharedLinkRepository: SharedLinkRepository;
    protected sharedLinkAssetRepository: SharedLinkAssetRepository;
    protected stackRepository: StackRepository;
    protected storageRepository: StorageRepository;
    protected syncRepository: SyncRepository;
    protected syncCheckpointRepository: SyncCheckpointRepository;
    protected systemMetadataRepository: SystemMetadataRepository;
    protected tagRepository: TagRepository;
    protected telemetryRepository: TelemetryRepository;
    protected trashRepository: TrashRepository;
    protected userRepository: UserRepository;
    protected versionRepository: VersionHistoryRepository;
    protected videoStreamRepository: VideoStreamRepository;
    protected viewRepository: ViewRepository;
    protected webAuthnRepository: WebAuthnRepository;
    protected websocketRepository: WebsocketRepository;
    protected workflowRepository: WorkflowRepository;
    protected storageCore: StorageCore;
    constructor(logger: LoggingRepository, accessRepository: AccessRepository, activityRepository: ActivityRepository, albumRepository: AlbumRepository, albumUserRepository: AlbumUserRepository, apiKeyRepository: ApiKeyRepository, appRepository: AppRepository, assetRepository: AssetRepository, assetEditRepository: AssetEditRepository, assetFileRepository: AssetFileRepository, assetJobRepository: AssetJobRepository, authChallengeRepository: AuthChallengeRepository, clusterGroupRepository: ClusterGroupRepository, configRepository: ConfigRepository, cronRepository: CronRepository, cryptoRepository: CryptoRepository, databaseRepository: DatabaseRepository, downloadRepository: DownloadRepository, duplicateRepository: DuplicateRepository, emailRepository: EmailRepository, eventRepository: EventRepository, integrityRepository: IntegrityRepository, jobRepository: JobRepository, libraryRepository: LibraryRepository, machineLearningRepository: MachineLearningRepository, mapRepository: MapRepository, mediaRepository: MediaRepository, memoryRepository: MemoryRepository, metadataRepository: MetadataRepository, moveRepository: MoveRepository, notificationRepository: NotificationRepository, oauthRepository: OAuthRepository, ocrRepository: OcrRepository, partnerRepository: PartnerRepository, passkeyRepository: PasskeyRepository, personRepository: PersonRepository, personUserRepository: PersonUserRepository, pluginRepository: PluginRepository, processRepository: ProcessRepository, searchRepository: SearchRepository, serverInfoRepository: ServerInfoRepository, sessionRepository: SessionRepository, sharedLinkRepository: SharedLinkRepository, sharedLinkAssetRepository: SharedLinkAssetRepository, stackRepository: StackRepository, storageRepository: StorageRepository, syncRepository: SyncRepository, syncCheckpointRepository: SyncCheckpointRepository, systemMetadataRepository: SystemMetadataRepository, tagRepository: TagRepository, telemetryRepository: TelemetryRepository, trashRepository: TrashRepository, userRepository: UserRepository, versionRepository: VersionHistoryRepository, videoStreamRepository: VideoStreamRepository, viewRepository: ViewRepository, webAuthnRepository: WebAuthnRepository, websocketRepository: WebsocketRepository, workflowRepository: WorkflowRepository);
    static create<T extends ClassConstructor<typeof BaseService>>(Service: T, ctx: BaseService): InstanceType<T>;
    get worker(): import("../enum.js").ImmichWorker | undefined;
    private get configRepos();
    getConfig(options: {
        withCache: boolean;
    }): Promise<{
        backup: {
            database: {
                enabled: boolean;
                cronExpression: string;
                keepLastAmount: number;
            };
            beta?: boolean | undefined;
        };
        ffmpeg: {
            crf: number;
            threads: number;
            preset: string;
            targetVideoCodec: import("../enum.js").VideoCodec;
            acceptedVideoCodecs: import("../enum.js").VideoCodec[];
            targetAudioCodec: import("../enum.js").AudioCodec;
            acceptedAudioCodecs: import("../enum.js").AudioCodec[];
            acceptedContainers: import("../enum.js").VideoContainer[];
            targetResolution: string;
            maxBitrate: string;
            bframes: number;
            refs: number;
            gopSize: number;
            temporalAQ: boolean;
            cqMode: import("../enum.js").CQMode;
            twoPass: boolean;
            preferredHwDevice: string;
            transcode: import("../enum.js").TranscodePolicy;
            accel: import("../enum.js").TranscodeHardwareAcceleration;
            accelDecode: boolean;
            tonemap: import("../enum.js").ToneMapping;
            realtime: {
                enabled: boolean;
                videoCodecs: import("../enum.js").VideoCodec[];
                resolutions: import("../enum.js").HlsVideoResolution[];
            };
        };
        integrityChecks: {
            missingFiles: {
                enabled: boolean;
                cronExpression: string;
            };
            untrackedFiles: {
                enabled: boolean;
                cronExpression: string;
            };
            checksumFiles: {
                enabled: boolean;
                cronExpression: string;
                timeLimit: number;
                percentageLimit: number;
            };
        };
        job: {
            thumbnailGeneration: {
                concurrency: number;
            };
            metadataExtraction: {
                concurrency: number;
            };
            videoConversion: {
                concurrency: number;
            };
            faceDetection: {
                concurrency: number;
            };
            smartSearch: {
                concurrency: number;
            };
            backgroundTask: {
                concurrency: number;
            };
            migration: {
                concurrency: number;
            };
            search: {
                concurrency: number;
            };
            sidecar: {
                concurrency: number;
            };
            library: {
                concurrency: number;
            };
            notifications: {
                concurrency: number;
            };
            ocr: {
                concurrency: number;
            };
            workflow: {
                concurrency: number;
            };
            editor: {
                concurrency: number;
            };
            integrityCheck: {
                concurrency: number;
            };
        };
        logging: {
            enabled: boolean;
            level: import("../enum.js").LogLevel;
        };
        machineLearning: {
            enabled: boolean;
            urls: string[];
            availabilityChecks: {
                enabled: boolean;
                timeout: number;
                interval: number;
            };
            clip: {
                enabled: boolean;
                modelName: string;
            };
            duplicateDetection: {
                enabled: boolean;
                maxDistance: number;
            };
            facialRecognition: {
                enabled: boolean;
                modelName: string;
                minScore: number;
                maxDistance: number;
                minFaces: number;
            };
            ocr: {
                enabled: boolean;
                modelName: string;
                maxResolution: number;
                minDetectionScore: number;
                minRecognitionScore: number;
            };
        };
        map: {
            enabled: boolean;
            lightStyle: string;
            darkStyle: string;
        };
        reverseGeocoding: {
            enabled: boolean;
        };
        metadata: {
            faces: {
                import: boolean;
            };
        };
        oauth: {
            autoLaunch: boolean;
            autoRegister: boolean;
            buttonText: string;
            clientId: string;
            clientSecret: string;
            tokenEndpointAuthMethod: import("../enum.js").OAuthTokenEndpointAuthMethod;
            timeout: number;
            allowInsecureRequests: boolean;
            defaultStorageQuota: number | null;
            enabled: boolean;
            issuerUrl: string;
            accountManagementUrl: string;
            scope: string;
            prompt: string;
            endSessionEndpoint: string;
            signingAlgorithm: string;
            profileSigningAlgorithm: string;
            storageLabelClaim: string;
            storageQuotaClaim: string;
            roleClaim: string;
            mobileOverrideEnabled: boolean;
            mobileRedirectUri: string;
        };
        passkey: {
            enabled: boolean;
            domain: string | null;
            additionalDomains: string[];
        };
        passwordLogin: {
            enabled: boolean;
        };
        storageTemplate: {
            enabled: boolean;
            hashVerificationEnabled: boolean;
            template: string;
        };
        image: {
            thumbnail: {
                format: import("../enum.js").ImageFormat;
                quality: number;
                size: number;
                progressive?: boolean | undefined;
            };
            preview: {
                format: import("../enum.js").ImageFormat;
                quality: number;
                size: number;
                progressive?: boolean | undefined;
            };
            fullsize: {
                enabled: boolean;
                format: import("../enum.js").ImageFormat;
                quality: number;
                progressive?: boolean | undefined;
            };
            colorspace: import("../enum.js").Colorspace;
            extractEmbedded: boolean;
        };
        newVersionCheck: {
            enabled: boolean;
            channel: import("../enum.js").ReleaseChannel;
        };
        nightlyTasks: {
            startTime: string;
            databaseCleanup: boolean;
            missingThumbnails: boolean;
            clusterNewFaces: boolean;
            generateMemories: boolean;
            syncQuotaUsage: boolean;
        };
        trash: {
            enabled: boolean;
            days: number;
        };
        theme: {
            customCss: string;
        };
        library: {
            scan: {
                enabled: boolean;
                cronExpression: string;
            };
            watch: {
                enabled: boolean;
            };
        };
        notifications: {
            smtp: {
                enabled: boolean;
                from: string;
                replyTo: string;
                transport: {
                    ignoreCert: boolean;
                    host: string;
                    port: number;
                    secure: boolean;
                    username: string;
                    password: string;
                };
            };
        };
        templates: {
            email: {
                welcomeTemplate: string;
                albumInviteTemplate: string;
                albumUpdateTemplate: string;
            };
        };
        server: {
            externalDomain: string;
            loginPageMessage: string;
            publicUsers: boolean;
        };
        user: {
            deleteDelay: number;
        };
    }>;
    updateConfig(newConfig: SystemConfig): Promise<{
        backup: {
            database: {
                enabled: boolean;
                cronExpression: string;
                keepLastAmount: number;
            };
            beta?: boolean | undefined;
        };
        ffmpeg: {
            crf: number;
            threads: number;
            preset: string;
            targetVideoCodec: import("../enum.js").VideoCodec;
            acceptedVideoCodecs: import("../enum.js").VideoCodec[];
            targetAudioCodec: import("../enum.js").AudioCodec;
            acceptedAudioCodecs: import("../enum.js").AudioCodec[];
            acceptedContainers: import("../enum.js").VideoContainer[];
            targetResolution: string;
            maxBitrate: string;
            bframes: number;
            refs: number;
            gopSize: number;
            temporalAQ: boolean;
            cqMode: import("../enum.js").CQMode;
            twoPass: boolean;
            preferredHwDevice: string;
            transcode: import("../enum.js").TranscodePolicy;
            accel: import("../enum.js").TranscodeHardwareAcceleration;
            accelDecode: boolean;
            tonemap: import("../enum.js").ToneMapping;
            realtime: {
                enabled: boolean;
                videoCodecs: import("../enum.js").VideoCodec[];
                resolutions: import("../enum.js").HlsVideoResolution[];
            };
        };
        integrityChecks: {
            missingFiles: {
                enabled: boolean;
                cronExpression: string;
            };
            untrackedFiles: {
                enabled: boolean;
                cronExpression: string;
            };
            checksumFiles: {
                enabled: boolean;
                cronExpression: string;
                timeLimit: number;
                percentageLimit: number;
            };
        };
        job: {
            thumbnailGeneration: {
                concurrency: number;
            };
            metadataExtraction: {
                concurrency: number;
            };
            videoConversion: {
                concurrency: number;
            };
            faceDetection: {
                concurrency: number;
            };
            smartSearch: {
                concurrency: number;
            };
            backgroundTask: {
                concurrency: number;
            };
            migration: {
                concurrency: number;
            };
            search: {
                concurrency: number;
            };
            sidecar: {
                concurrency: number;
            };
            library: {
                concurrency: number;
            };
            notifications: {
                concurrency: number;
            };
            ocr: {
                concurrency: number;
            };
            workflow: {
                concurrency: number;
            };
            editor: {
                concurrency: number;
            };
            integrityCheck: {
                concurrency: number;
            };
        };
        logging: {
            enabled: boolean;
            level: import("../enum.js").LogLevel;
        };
        machineLearning: {
            enabled: boolean;
            urls: string[];
            availabilityChecks: {
                enabled: boolean;
                timeout: number;
                interval: number;
            };
            clip: {
                enabled: boolean;
                modelName: string;
            };
            duplicateDetection: {
                enabled: boolean;
                maxDistance: number;
            };
            facialRecognition: {
                enabled: boolean;
                modelName: string;
                minScore: number;
                maxDistance: number;
                minFaces: number;
            };
            ocr: {
                enabled: boolean;
                modelName: string;
                maxResolution: number;
                minDetectionScore: number;
                minRecognitionScore: number;
            };
        };
        map: {
            enabled: boolean;
            lightStyle: string;
            darkStyle: string;
        };
        reverseGeocoding: {
            enabled: boolean;
        };
        metadata: {
            faces: {
                import: boolean;
            };
        };
        oauth: {
            autoLaunch: boolean;
            autoRegister: boolean;
            buttonText: string;
            clientId: string;
            clientSecret: string;
            tokenEndpointAuthMethod: import("../enum.js").OAuthTokenEndpointAuthMethod;
            timeout: number;
            allowInsecureRequests: boolean;
            defaultStorageQuota: number | null;
            enabled: boolean;
            issuerUrl: string;
            accountManagementUrl: string;
            scope: string;
            prompt: string;
            endSessionEndpoint: string;
            signingAlgorithm: string;
            profileSigningAlgorithm: string;
            storageLabelClaim: string;
            storageQuotaClaim: string;
            roleClaim: string;
            mobileOverrideEnabled: boolean;
            mobileRedirectUri: string;
        };
        passkey: {
            enabled: boolean;
            domain: string | null;
            additionalDomains: string[];
        };
        passwordLogin: {
            enabled: boolean;
        };
        storageTemplate: {
            enabled: boolean;
            hashVerificationEnabled: boolean;
            template: string;
        };
        image: {
            thumbnail: {
                format: import("../enum.js").ImageFormat;
                quality: number;
                size: number;
                progressive?: boolean | undefined;
            };
            preview: {
                format: import("../enum.js").ImageFormat;
                quality: number;
                size: number;
                progressive?: boolean | undefined;
            };
            fullsize: {
                enabled: boolean;
                format: import("../enum.js").ImageFormat;
                quality: number;
                progressive?: boolean | undefined;
            };
            colorspace: import("../enum.js").Colorspace;
            extractEmbedded: boolean;
        };
        newVersionCheck: {
            enabled: boolean;
            channel: import("../enum.js").ReleaseChannel;
        };
        nightlyTasks: {
            startTime: string;
            databaseCleanup: boolean;
            missingThumbnails: boolean;
            clusterNewFaces: boolean;
            generateMemories: boolean;
            syncQuotaUsage: boolean;
        };
        trash: {
            enabled: boolean;
            days: number;
        };
        theme: {
            customCss: string;
        };
        library: {
            scan: {
                enabled: boolean;
                cronExpression: string;
            };
            watch: {
                enabled: boolean;
            };
        };
        notifications: {
            smtp: {
                enabled: boolean;
                from: string;
                replyTo: string;
                transport: {
                    ignoreCert: boolean;
                    host: string;
                    port: number;
                    secure: boolean;
                    username: string;
                    password: string;
                };
            };
        };
        templates: {
            email: {
                welcomeTemplate: string;
                albumInviteTemplate: string;
                albumUpdateTemplate: string;
            };
        };
        server: {
            externalDomain: string;
            loginPageMessage: string;
            publicUsers: boolean;
        };
        user: {
            deleteDelay: number;
        };
    }>;
    requireAccess(request: AccessRequest): Promise<void>;
    checkAccess(request: AccessRequest): Promise<Set<string>>;
    requirePersonAccess(request: AccessPersonRequest): Promise<void>;
    checkPersonAccess(request: AccessPersonRequest): Promise<Set<import("../repositories/person.repository.js").PersonId>>;
    isSetupAvailable(): Promise<boolean>;
    requireSetupAvailable(): Promise<void>;
    createUser(dto: Omit<Insertable<UserTable>, 'clusterGroupId'> & {
        email: string;
    }): Promise<UserAdmin>;
    protected createLoginResponse(user: UserAdmin, loginDetails: LoginDetails, oauthSid?: string, oauthBearerToken?: string): Promise<import("../dtos/auth.dto.js").LoginResponseDto>;
}

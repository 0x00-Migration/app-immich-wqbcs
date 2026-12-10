import { WorkflowTrigger } from '@immich/plugin-sdk';
import z from 'zod';
import { asIntegerEnum } from "./utils/helpers.js";
export var AuthType;
(function (AuthType) {
    AuthType["Password"] = "password";
    AuthType["OAuth"] = "oauth";
    AuthType["Passkey"] = "passkey";
})(AuthType || (AuthType = {}));
export var AuthChallengeType;
(function (AuthChallengeType) {
    AuthChallengeType["PasskeyRegistration"] = "PasskeyRegistration";
    AuthChallengeType["PasskeyAuthentication"] = "PasskeyAuthentication";
})(AuthChallengeType || (AuthChallengeType = {}));
export var ImmichCookie;
(function (ImmichCookie) {
    ImmichCookie["AccessToken"] = "immich_access_token";
    ImmichCookie["MaintenanceToken"] = "immich_maintenance_token";
    ImmichCookie["AuthType"] = "immich_auth_type";
    ImmichCookie["IsAuthenticated"] = "immich_is_authenticated";
    ImmichCookie["SharedLinkToken"] = "immich_shared_link_token";
    ImmichCookie["OAuthState"] = "immich_oauth_state";
    ImmichCookie["OAuthCodeVerifier"] = "immich_oauth_code_verifier";
})(ImmichCookie || (ImmichCookie = {}));
export var ImmichHeader;
(function (ImmichHeader) {
    ImmichHeader["ApiKey"] = "x-api-key";
    ImmichHeader["UserToken"] = "x-immich-user-token";
    ImmichHeader["SessionToken"] = "x-immich-session-token";
    ImmichHeader["SharedLinkKey"] = "x-immich-share-key";
    ImmichHeader["SharedLinkSlug"] = "x-immich-share-slug";
    ImmichHeader["Checksum"] = "x-immich-checksum";
    ImmichHeader["CorrelationId"] = "X-Correlation-ID";
    ImmichHeader["HlsInitSegment"] = "x-immich-hls-msn";
    ImmichHeader["HlsPosition"] = "x-immich-hls-pos";
})(ImmichHeader || (ImmichHeader = {}));
export var ImmichQuery;
(function (ImmichQuery) {
    ImmichQuery["SharedLinkKey"] = "key";
    ImmichQuery["SharedLinkSlug"] = "slug";
    ImmichQuery["ApiKey"] = "apiKey";
    ImmichQuery["SessionKey"] = "sessionKey";
})(ImmichQuery || (ImmichQuery = {}));
export var AssetType;
(function (AssetType) {
    AssetType["Image"] = "IMAGE";
    AssetType["Video"] = "VIDEO";
    AssetType["Audio"] = "AUDIO";
    AssetType["Other"] = "OTHER";
})(AssetType || (AssetType = {}));
export const AssetTypeSchema = z.enum(AssetType).describe('Asset type').meta({ id: 'AssetTypeEnum' });
export var ChecksumAlgorithm;
(function (ChecksumAlgorithm) {
    ChecksumAlgorithm["sha1File"] = "sha1";
    ChecksumAlgorithm["sha1Path"] = "sha1-path";
})(ChecksumAlgorithm || (ChecksumAlgorithm = {}));
export var AssetFileType;
(function (AssetFileType) {
    AssetFileType["FullSize"] = "fullsize";
    AssetFileType["Preview"] = "preview";
    AssetFileType["Thumbnail"] = "thumbnail";
    AssetFileType["Sidecar"] = "sidecar";
    AssetFileType["EncodedVideo"] = "encoded_video";
})(AssetFileType || (AssetFileType = {}));
export const AssetFileTypeSchema = z.enum(AssetFileType).describe('Type of file').meta({ id: 'AssetFileType' });
export var AlbumUserRole;
(function (AlbumUserRole) {
    AlbumUserRole["Editor"] = "editor";
    AlbumUserRole["Owner"] = "owner";
    AlbumUserRole["Viewer"] = "viewer";
})(AlbumUserRole || (AlbumUserRole = {}));
export const AlbumUserRoleSchema = z.enum(AlbumUserRole).describe('Album user role').meta({ id: 'AlbumUserRole' });
export var AssetOrder;
(function (AssetOrder) {
    AssetOrder["Asc"] = "asc";
    AssetOrder["Desc"] = "desc";
})(AssetOrder || (AssetOrder = {}));
export const AssetOrderSchema = z.enum(AssetOrder).describe('Asset sort order').meta({ id: 'AssetOrder' });
export var AssetOrderBy;
(function (AssetOrderBy) {
    AssetOrderBy["TakenAt"] = "takenAt";
    AssetOrderBy["CreatedAt"] = "createdAt";
})(AssetOrderBy || (AssetOrderBy = {}));
export const AssetOrderBySchema = z.enum(AssetOrderBy).describe('Asset sorting property').meta({ id: 'AssetOrderBy' });
export var MemoryType;
(function (MemoryType) {
    MemoryType["OnThisDay"] = "on_this_day";
    MemoryType["Birthday"] = "birthday";
})(MemoryType || (MemoryType = {}));
export const MemoryTypeSchema = z.enum(MemoryType).describe('Memory type').meta({ id: 'MemoryType' });
export var SharingDirection;
(function (SharingDirection) {
    SharingDirection["SharedBy"] = "shared-by";
    SharingDirection["SharedWith"] = "shared-with";
})(SharingDirection || (SharingDirection = {}));
export const SharingDirectionSchema = z
    .enum(SharingDirection)
    .describe('Sharing direction')
    .meta({ id: 'SharingDirection' });
export const PartnerDirectionSchema = z
    .enum(SharingDirection)
    .describe('Partner direction')
    .meta({ id: 'PartnerDirection' });
export var AssetOrderWithRandom;
(function (AssetOrderWithRandom) {
    AssetOrderWithRandom["Asc"] = "asc";
    AssetOrderWithRandom["Desc"] = "desc";
    AssetOrderWithRandom["Random"] = "random";
})(AssetOrderWithRandom || (AssetOrderWithRandom = {}));
export const AssetOrderWithRandomSchema = z
    .enum(AssetOrderWithRandom)
    .describe('Sort order')
    .meta({ id: 'MemorySearchOrder' });
export var Permission;
(function (Permission) {
    Permission["All"] = "all";
    Permission["ActivityCreate"] = "activity.create";
    Permission["ActivityRead"] = "activity.read";
    Permission["ActivityUpdate"] = "activity.update";
    Permission["ActivityDelete"] = "activity.delete";
    Permission["ActivityStatistics"] = "activity.statistics";
    Permission["ApiKeyCreate"] = "apiKey.create";
    Permission["ApiKeyRead"] = "apiKey.read";
    Permission["ApiKeyUpdate"] = "apiKey.update";
    Permission["ApiKeyDelete"] = "apiKey.delete";
    Permission["ApiKeyRotate"] = "apiKey.rotate";
    Permission["AssetRead"] = "asset.read";
    Permission["AssetUpdate"] = "asset.update";
    Permission["AssetDelete"] = "asset.delete";
    Permission["AssetStatistics"] = "asset.statistics";
    Permission["AssetShare"] = "asset.share";
    Permission["AssetView"] = "asset.view";
    Permission["AssetDownload"] = "asset.download";
    Permission["AssetUpload"] = "asset.upload";
    Permission["AssetCopy"] = "asset.copy";
    Permission["AssetDerive"] = "asset.derive";
    Permission["AssetFileRead"] = "assetFile.read";
    Permission["AssetFileDelete"] = "assetFile.delete";
    Permission["AssetFileDownload"] = "assetFile.download";
    Permission["AssetEditGet"] = "asset.edit.get";
    Permission["AssetEditCreate"] = "asset.edit.create";
    Permission["AssetEditDelete"] = "asset.edit.delete";
    Permission["AlbumCreate"] = "album.create";
    Permission["AlbumRead"] = "album.read";
    Permission["AlbumUpdate"] = "album.update";
    Permission["AlbumDelete"] = "album.delete";
    Permission["AlbumStatistics"] = "album.statistics";
    Permission["AlbumShare"] = "album.share";
    Permission["AlbumDownload"] = "album.download";
    Permission["AlbumAssetCreate"] = "albumAsset.create";
    Permission["AlbumAssetDelete"] = "albumAsset.delete";
    Permission["AlbumUserCreate"] = "albumUser.create";
    Permission["AlbumUserUpdate"] = "albumUser.update";
    Permission["AlbumUserDelete"] = "albumUser.delete";
    Permission["AuthChangePassword"] = "auth.changePassword";
    Permission["AuthDeviceDelete"] = "authDevice.delete";
    Permission["ArchiveRead"] = "archive.read";
    Permission["BackupList"] = "backup.list";
    Permission["BackupDownload"] = "backup.download";
    Permission["BackupUpload"] = "backup.upload";
    Permission["BackupDelete"] = "backup.delete";
    Permission["ClusterGroupRead"] = "clusterGroup.read";
    Permission["ClusterGroupLeave"] = "clusterGroup.leave";
    Permission["ClusterGroupAdmin"] = "clusterGroup.admin";
    Permission["ClusterGroupRequestCreate"] = "clusterGroupRequest.create";
    Permission["ClusterGroupRequestRead"] = "clusterGroupRequest.read";
    Permission["ClusterGroupRequestDelete"] = "clusterGroupRequest.delete";
    Permission["AdminConfigRead"] = "adminConfig.read";
    Permission["AdminConfigUpdate"] = "adminConfig.update";
    Permission["UserConfigRead"] = "userConfig.read";
    Permission["DuplicateRead"] = "duplicate.read";
    Permission["DuplicateDelete"] = "duplicate.delete";
    Permission["FaceCreate"] = "face.create";
    Permission["FaceRead"] = "face.read";
    Permission["FaceUpdate"] = "face.update";
    Permission["FaceDelete"] = "face.delete";
    Permission["FolderRead"] = "folder.read";
    Permission["JobCreate"] = "job.create";
    Permission["JobRead"] = "job.read";
    Permission["LibraryCreate"] = "library.create";
    Permission["LibraryRead"] = "library.read";
    Permission["LibraryUpdate"] = "library.update";
    Permission["LibraryDelete"] = "library.delete";
    Permission["LibraryStatistics"] = "library.statistics";
    Permission["TimelineRead"] = "timeline.read";
    Permission["TimelineDownload"] = "timeline.download";
    Permission["Maintenance"] = "maintenance";
    Permission["MapRead"] = "map.read";
    Permission["MapSearch"] = "map.search";
    Permission["MemoryCreate"] = "memory.create";
    Permission["MemoryRead"] = "memory.read";
    Permission["MemoryUpdate"] = "memory.update";
    Permission["MemoryDelete"] = "memory.delete";
    Permission["MemoryStatistics"] = "memory.statistics";
    Permission["MemoryAssetCreate"] = "memoryAsset.create";
    Permission["MemoryAssetDelete"] = "memoryAsset.delete";
    Permission["NotificationCreate"] = "notification.create";
    Permission["NotificationRead"] = "notification.read";
    Permission["NotificationUpdate"] = "notification.update";
    Permission["NotificationDelete"] = "notification.delete";
    Permission["PartnerCreate"] = "partner.create";
    Permission["PartnerRead"] = "partner.read";
    Permission["PartnerUpdate"] = "partner.update";
    Permission["PartnerDelete"] = "partner.delete";
    Permission["PasskeyRead"] = "passkey.read";
    Permission["PasskeyUpdate"] = "passkey.update";
    Permission["PasskeyDelete"] = "passkey.delete";
    Permission["PersonCreate"] = "person.create";
    Permission["PersonRead"] = "person.read";
    Permission["PersonUpdate"] = "person.update";
    Permission["PersonDelete"] = "person.delete";
    Permission["PersonStatistics"] = "person.statistics";
    Permission["PersonMerge"] = "person.merge";
    Permission["PersonReassign"] = "person.reassign";
    Permission["PinCodeCreate"] = "pinCode.create";
    Permission["PinCodeUpdate"] = "pinCode.update";
    Permission["PinCodeDelete"] = "pinCode.delete";
    Permission["PluginCreate"] = "plugin.create";
    Permission["PluginRead"] = "plugin.read";
    Permission["PluginUpdate"] = "plugin.update";
    Permission["PluginDelete"] = "plugin.delete";
    Permission["ServerAbout"] = "server.about";
    Permission["ServerApkLinks"] = "server.apkLinks";
    Permission["ServerStorage"] = "server.storage";
    Permission["ServerStatistics"] = "server.statistics";
    Permission["ServerVersionCheck"] = "server.versionCheck";
    Permission["ServerLicenseRead"] = "serverLicense.read";
    Permission["ServerLicenseUpdate"] = "serverLicense.update";
    Permission["ServerLicenseDelete"] = "serverLicense.delete";
    Permission["SessionCreate"] = "session.create";
    Permission["SessionRead"] = "session.read";
    Permission["SessionUpdate"] = "session.update";
    Permission["SessionDelete"] = "session.delete";
    Permission["SessionLock"] = "session.lock";
    Permission["SharedLinkCreate"] = "sharedLink.create";
    Permission["SharedLinkRead"] = "sharedLink.read";
    Permission["SharedLinkUpdate"] = "sharedLink.update";
    Permission["SharedLinkDelete"] = "sharedLink.delete";
    Permission["StackCreate"] = "stack.create";
    Permission["StackRead"] = "stack.read";
    Permission["StackUpdate"] = "stack.update";
    Permission["StackDelete"] = "stack.delete";
    Permission["SyncStream"] = "sync.stream";
    Permission["SyncCheckpointRead"] = "syncCheckpoint.read";
    Permission["SyncCheckpointUpdate"] = "syncCheckpoint.update";
    Permission["SyncCheckpointDelete"] = "syncCheckpoint.delete";
    Permission["SystemConfigRead"] = "systemConfig.read";
    Permission["SystemConfigUpdate"] = "systemConfig.update";
    Permission["SystemMetadataRead"] = "systemMetadata.read";
    Permission["SystemMetadataUpdate"] = "systemMetadata.update";
    Permission["TagCreate"] = "tag.create";
    Permission["TagRead"] = "tag.read";
    Permission["TagUpdate"] = "tag.update";
    Permission["TagDelete"] = "tag.delete";
    Permission["TagAsset"] = "tag.asset";
    Permission["UserRead"] = "user.read";
    Permission["UserUpdate"] = "user.update";
    Permission["UserLicenseCreate"] = "userLicense.create";
    Permission["UserLicenseRead"] = "userLicense.read";
    Permission["UserLicenseUpdate"] = "userLicense.update";
    Permission["UserLicenseDelete"] = "userLicense.delete";
    Permission["UserOnboardingRead"] = "userOnboarding.read";
    Permission["UserOnboardingUpdate"] = "userOnboarding.update";
    Permission["UserOnboardingDelete"] = "userOnboarding.delete";
    Permission["UserPreferenceRead"] = "userPreference.read";
    Permission["UserPreferenceUpdate"] = "userPreference.update";
    Permission["UserProfileImageCreate"] = "userProfileImage.create";
    Permission["UserProfileImageRead"] = "userProfileImage.read";
    Permission["UserProfileImageUpdate"] = "userProfileImage.update";
    Permission["UserProfileImageDelete"] = "userProfileImage.delete";
    Permission["QueueRead"] = "queue.read";
    Permission["QueueUpdate"] = "queue.update";
    Permission["QueueJobCreate"] = "queueJob.create";
    Permission["QueueJobRead"] = "queueJob.read";
    Permission["QueueJobUpdate"] = "queueJob.update";
    Permission["QueueJobDelete"] = "queueJob.delete";
    Permission["WorkflowCreate"] = "workflow.create";
    Permission["WorkflowRead"] = "workflow.read";
    Permission["WorkflowUpdate"] = "workflow.update";
    Permission["WorkflowDelete"] = "workflow.delete";
    Permission["WorkflowLogs"] = "workflow.logs";
    Permission["AdminUserCreate"] = "adminUser.create";
    Permission["AdminUserRead"] = "adminUser.read";
    Permission["AdminUserUpdate"] = "adminUser.update";
    Permission["AdminUserDelete"] = "adminUser.delete";
    Permission["AdminSessionRead"] = "adminSession.read";
    Permission["AdminAuthUnlinkAll"] = "adminAuth.unlinkAll";
})(Permission || (Permission = {}));
export var SharedLinkType;
(function (SharedLinkType) {
    SharedLinkType["Album"] = "ALBUM";
    SharedLinkType["Individual"] = "INDIVIDUAL";
})(SharedLinkType || (SharedLinkType = {}));
export const SharedLinkTypeSchema = z.enum(SharedLinkType).describe('Shared link type').meta({ id: 'SharedLinkType' });
export var StorageFolder;
(function (StorageFolder) {
    StorageFolder["EncodedVideo"] = "encoded-video";
    StorageFolder["Library"] = "library";
    StorageFolder["Upload"] = "upload";
    StorageFolder["Profile"] = "profile";
    StorageFolder["Thumbnails"] = "thumbs";
    StorageFolder["Backups"] = "backups";
})(StorageFolder || (StorageFolder = {}));
export const StorageFolderSchema = z.enum(StorageFolder).describe('Storage folder').meta({ id: 'StorageFolder' });
export var SystemMetadataKey;
(function (SystemMetadataKey) {
    SystemMetadataKey["MediaLocation"] = "MediaLocation";
    SystemMetadataKey["ReverseGeocodingState"] = "reverse-geocoding-state";
    SystemMetadataKey["FacialRecognitionState"] = "facial-recognition-state";
    SystemMetadataKey["MemoriesState"] = "memories-state";
    SystemMetadataKey["AdminOnboarding"] = "admin-onboarding";
    SystemMetadataKey["MaintenanceMode"] = "maintenance-mode";
    SystemMetadataKey["SystemConfig"] = "system-config";
    SystemMetadataKey["SystemFlags"] = "system-flags";
    SystemMetadataKey["VersionCheckState"] = "version-check-state";
    SystemMetadataKey["License"] = "license";
    SystemMetadataKey["IntegrityChecksumCheckpoint"] = "integrity-checksum-checkpoint";
})(SystemMetadataKey || (SystemMetadataKey = {}));
export var UserMetadataKey;
(function (UserMetadataKey) {
    UserMetadataKey["Preferences"] = "preferences";
    UserMetadataKey["License"] = "license";
    UserMetadataKey["Onboarding"] = "onboarding";
})(UserMetadataKey || (UserMetadataKey = {}));
export const UserMetadataKeySchema = z
    .enum(UserMetadataKey)
    .describe('User metadata key')
    .meta({ id: 'UserMetadataKey' });
export var AssetMetadataKey;
(function (AssetMetadataKey) {
    AssetMetadataKey["MobileApp"] = "mobile-app";
})(AssetMetadataKey || (AssetMetadataKey = {}));
export var UserAvatarColor;
(function (UserAvatarColor) {
    UserAvatarColor["Primary"] = "primary";
    UserAvatarColor["Pink"] = "pink";
    UserAvatarColor["Red"] = "red";
    UserAvatarColor["Yellow"] = "yellow";
    UserAvatarColor["Blue"] = "blue";
    UserAvatarColor["Green"] = "green";
    UserAvatarColor["Purple"] = "purple";
    UserAvatarColor["Orange"] = "orange";
    UserAvatarColor["Gray"] = "gray";
    UserAvatarColor["Amber"] = "amber";
})(UserAvatarColor || (UserAvatarColor = {}));
export const UserAvatarColorSchema = z
    .enum(UserAvatarColor)
    .describe('User avatar color')
    .meta({ id: 'UserAvatarColor' });
export var PersonUpdateStrategy;
(function (PersonUpdateStrategy) {
    PersonUpdateStrategy["Self"] = "self";
    PersonUpdateStrategy["Everyone"] = "everyone";
})(PersonUpdateStrategy || (PersonUpdateStrategy = {}));
export const PersonUpdateStrategySchema = z
    .enum(PersonUpdateStrategy)
    .describe('Which person records to update when editing a person')
    .meta({ id: 'PersonUpdateStrategy' });
export var UserStatus;
(function (UserStatus) {
    UserStatus["Active"] = "active";
    UserStatus["Removing"] = "removing";
    UserStatus["Deleted"] = "deleted";
})(UserStatus || (UserStatus = {}));
export const UserStatusSchema = z.enum(UserStatus).describe('User status').meta({ id: 'UserStatus' });
export var AssetStatus;
(function (AssetStatus) {
    AssetStatus["Active"] = "active";
    AssetStatus["Trashed"] = "trashed";
    AssetStatus["Deleted"] = "deleted";
})(AssetStatus || (AssetStatus = {}));
export var SourceType;
(function (SourceType) {
    SourceType["MachineLearning"] = "machine-learning";
    SourceType["Exif"] = "exif";
    SourceType["Manual"] = "manual";
})(SourceType || (SourceType = {}));
export const SourceTypeSchema = z.enum(SourceType).describe('Face detection source type').meta({ id: 'SourceType' });
export var IntegrityReport;
(function (IntegrityReport) {
    IntegrityReport["UntrackedFile"] = "untracked_file";
    IntegrityReport["MissingFile"] = "missing_file";
    IntegrityReport["ChecksumFail"] = "checksum_mismatch";
})(IntegrityReport || (IntegrityReport = {}));
export const IntegrityReportSchema = z
    .enum(IntegrityReport)
    .describe('Integrity report type')
    .meta({ id: 'IntegrityReport' });
export var ManualJobName;
(function (ManualJobName) {
    ManualJobName["PersonCleanup"] = "person-cleanup";
    ManualJobName["TagCleanup"] = "tag-cleanup";
    ManualJobName["UserCleanup"] = "user-cleanup";
    ManualJobName["MemoryCleanup"] = "memory-cleanup";
    ManualJobName["MemoryCreate"] = "memory-create";
    ManualJobName["BackupDatabase"] = "backup-database";
    ManualJobName["IntegrityMissingFiles"] = "integrity-missing-files";
    ManualJobName["IntegrityUntrackedFiles"] = "integrity-untracked-files";
    ManualJobName["IntegrityChecksumFiles"] = "integrity-checksum-mismatch";
    ManualJobName["IntegrityMissingFilesRefresh"] = "integrity-missing-files-refresh";
    ManualJobName["IntegrityUntrackedFilesRefresh"] = "integrity-untracked-files-refresh";
    ManualJobName["IntegrityChecksumFilesRefresh"] = "integrity-checksum-mismatch-refresh";
    ManualJobName["IntegrityMissingFilesDeleteAll"] = "integrity-missing-files-delete-all";
    ManualJobName["IntegrityUntrackedFilesDeleteAll"] = "integrity-untracked-files-delete-all";
    ManualJobName["IntegrityChecksumFilesDeleteAll"] = "integrity-checksum-mismatch-delete-all";
})(ManualJobName || (ManualJobName = {}));
export const ManualJobNameSchema = z.enum(ManualJobName).describe('Manual job name').meta({ id: 'ManualJobName' });
export var AssetPathType;
(function (AssetPathType) {
    AssetPathType["Original"] = "original";
    AssetPathType["EncodedVideo"] = "encoded_video";
})(AssetPathType || (AssetPathType = {}));
export var PersonPathType;
(function (PersonPathType) {
    PersonPathType["Face"] = "face";
})(PersonPathType || (PersonPathType = {}));
export var UserPathType;
(function (UserPathType) {
    UserPathType["Profile"] = "profile";
})(UserPathType || (UserPathType = {}));
export var TranscodePolicy;
(function (TranscodePolicy) {
    TranscodePolicy["All"] = "all";
    TranscodePolicy["Optimal"] = "optimal";
    TranscodePolicy["Bitrate"] = "bitrate";
    TranscodePolicy["Required"] = "required";
    TranscodePolicy["Disabled"] = "disabled";
})(TranscodePolicy || (TranscodePolicy = {}));
export const TranscodePolicySchema = z
    .enum(TranscodePolicy)
    .describe('Transcode policy')
    .meta({ id: 'TranscodePolicy' });
export var TranscodeTarget;
(function (TranscodeTarget) {
    TranscodeTarget["None"] = "NONE";
    TranscodeTarget["Audio"] = "AUDIO";
    TranscodeTarget["Video"] = "VIDEO";
    TranscodeTarget["All"] = "ALL";
})(TranscodeTarget || (TranscodeTarget = {}));
export var VideoCodec;
(function (VideoCodec) {
    VideoCodec["H264"] = "h264";
    VideoCodec["Hevc"] = "hevc";
    VideoCodec["Vp9"] = "vp9";
    VideoCodec["Av1"] = "av1";
})(VideoCodec || (VideoCodec = {}));
export const VideoCodecSchema = z.enum(VideoCodec).describe('Target video codec').meta({ id: 'VideoCodec' });
export var AudioCodec;
(function (AudioCodec) {
    AudioCodec["Mp3"] = "mp3";
    AudioCodec["Aac"] = "aac";
    AudioCodec["Opus"] = "opus";
    AudioCodec["PcmS16le"] = "pcm_s16le";
})(AudioCodec || (AudioCodec = {}));
export const AudioCodecSchema = z.enum(AudioCodec).describe('Target audio codec').meta({ id: 'AudioCodec' });
export var VideoContainer;
(function (VideoContainer) {
    VideoContainer["Mov"] = "mov";
    VideoContainer["Mp4"] = "mp4";
    VideoContainer["Ogg"] = "ogg";
    VideoContainer["Webm"] = "webm";
})(VideoContainer || (VideoContainer = {}));
export const VideoContainerSchema = z
    .enum(VideoContainer)
    .describe('Accepted video containers')
    .meta({ id: 'VideoContainer' });
export var TranscodeHardwareAcceleration;
(function (TranscodeHardwareAcceleration) {
    TranscodeHardwareAcceleration["Nvenc"] = "nvenc";
    TranscodeHardwareAcceleration["Qsv"] = "qsv";
    TranscodeHardwareAcceleration["Vaapi"] = "vaapi";
    TranscodeHardwareAcceleration["Rkmpp"] = "rkmpp";
    TranscodeHardwareAcceleration["Disabled"] = "disabled";
})(TranscodeHardwareAcceleration || (TranscodeHardwareAcceleration = {}));
export const TranscodeHardwareAccelerationSchema = z
    .enum(TranscodeHardwareAcceleration)
    .describe('Transcode hardware acceleration')
    .meta({ id: 'TranscodeHWAccel' });
export var ToneMapping;
(function (ToneMapping) {
    ToneMapping["Hable"] = "hable";
    ToneMapping["Mobius"] = "mobius";
    ToneMapping["Reinhard"] = "reinhard";
    ToneMapping["Disabled"] = "disabled";
})(ToneMapping || (ToneMapping = {}));
export const ToneMappingSchema = z.enum(ToneMapping).describe('Tone mapping').meta({ id: 'ToneMapping' });
export var CQMode;
(function (CQMode) {
    CQMode["Auto"] = "auto";
    CQMode["Cqp"] = "cqp";
    CQMode["Icq"] = "icq";
})(CQMode || (CQMode = {}));
export const CQModeSchema = z.enum(CQMode).describe('CQ mode').meta({ id: 'CQMode' });
export var HlsVideoResolution;
(function (HlsVideoResolution) {
    HlsVideoResolution[HlsVideoResolution["p480"] = 480] = "p480";
    HlsVideoResolution[HlsVideoResolution["p720"] = 720] = "p720";
    HlsVideoResolution[HlsVideoResolution["p1080"] = 1080] = "p1080";
    HlsVideoResolution[HlsVideoResolution["p1440"] = 1440] = "p1440";
    HlsVideoResolution[HlsVideoResolution["p2160"] = 2160] = "p2160";
})(HlsVideoResolution || (HlsVideoResolution = {}));
export const HlsVideoResolutionSchema = z
    .enum(HlsVideoResolution)
    .describe('HLS video resolution')
    .meta({ id: 'HlsVideoResolution', type: 'integer' });
export var Colorspace;
(function (Colorspace) {
    Colorspace["Srgb"] = "srgb";
    Colorspace["P3"] = "p3";
})(Colorspace || (Colorspace = {}));
export const ColorspaceSchema = z.enum(Colorspace).describe('Colorspace').meta({ id: 'Colorspace' });
export var ImageFormat;
(function (ImageFormat) {
    ImageFormat["Jpeg"] = "jpeg";
    ImageFormat["Jxl"] = "jxl";
    ImageFormat["Webp"] = "webp";
})(ImageFormat || (ImageFormat = {}));
export const ImageFormatSchema = z.enum(ImageFormat).describe('Image format').meta({ id: 'ImageFormat' });
export var RawExtractedFormat;
(function (RawExtractedFormat) {
    RawExtractedFormat["Jpeg"] = "jpeg";
    RawExtractedFormat["Jxl"] = "jxl";
})(RawExtractedFormat || (RawExtractedFormat = {}));
export var LogLevel;
(function (LogLevel) {
    LogLevel["Verbose"] = "verbose";
    LogLevel["Debug"] = "debug";
    LogLevel["Log"] = "log";
    LogLevel["Warn"] = "warn";
    LogLevel["Error"] = "error";
    LogLevel["Fatal"] = "fatal";
})(LogLevel || (LogLevel = {}));
export const LogLevelSchema = z.enum(LogLevel).describe('Log level').meta({ id: 'LogLevel' });
export var LogFormat;
(function (LogFormat) {
    LogFormat["Console"] = "console";
    LogFormat["Json"] = "json";
})(LogFormat || (LogFormat = {}));
export const LogFormatSchema = z.enum(LogFormat).describe('Log format').meta({ id: 'LogFormat' });
export var ApiCustomExtension;
(function (ApiCustomExtension) {
    ApiCustomExtension["Permission"] = "x-immich-permission";
    ApiCustomExtension["AdminOnly"] = "x-immich-admin-only";
    ApiCustomExtension["History"] = "x-immich-history";
    ApiCustomExtension["State"] = "x-immich-state";
    ApiCustomExtension["Required"] = "x-immich-required";
})(ApiCustomExtension || (ApiCustomExtension = {}));
export var MetadataKey;
(function (MetadataKey) {
    MetadataKey["AuthRoute"] = "auth_route";
    MetadataKey["ApiKeySecurity"] = "api_key";
    MetadataKey["EventConfig"] = "event_config";
    MetadataKey["JobConfig"] = "job_config";
    MetadataKey["TelemetryEnabled"] = "telemetry_enabled";
})(MetadataKey || (MetadataKey = {}));
export var RouteKey;
(function (RouteKey) {
    RouteKey["Asset"] = "assets";
    RouteKey["User"] = "users";
})(RouteKey || (RouteKey = {}));
export var CacheControl;
(function (CacheControl) {
    CacheControl["PrivateWithCache"] = "private_with_cache";
    CacheControl["PrivateWithoutCache"] = "private_without_cache";
    CacheControl["None"] = "none";
})(CacheControl || (CacheControl = {}));
export var ImmichEnvironment;
(function (ImmichEnvironment) {
    ImmichEnvironment["Development"] = "development";
    ImmichEnvironment["Testing"] = "testing";
    ImmichEnvironment["Production"] = "production";
})(ImmichEnvironment || (ImmichEnvironment = {}));
export const ImmichEnvironmentSchema = z
    .enum(ImmichEnvironment)
    .describe('Immich environment')
    .meta({ id: 'ImmichEnvironment' });
export var ImmichWorker;
(function (ImmichWorker) {
    ImmichWorker["Api"] = "api";
    ImmichWorker["Maintenance"] = "maintenance";
    ImmichWorker["Microservices"] = "microservices";
})(ImmichWorker || (ImmichWorker = {}));
export var ImmichTelemetry;
(function (ImmichTelemetry) {
    ImmichTelemetry["Host"] = "host";
    ImmichTelemetry["Api"] = "api";
    ImmichTelemetry["Io"] = "io";
    ImmichTelemetry["Repo"] = "repo";
    ImmichTelemetry["Job"] = "job";
})(ImmichTelemetry || (ImmichTelemetry = {}));
export var ExifOrientation;
(function (ExifOrientation) {
    ExifOrientation[ExifOrientation["Horizontal"] = 1] = "Horizontal";
    ExifOrientation[ExifOrientation["MirrorHorizontal"] = 2] = "MirrorHorizontal";
    ExifOrientation[ExifOrientation["Rotate180"] = 3] = "Rotate180";
    ExifOrientation[ExifOrientation["MirrorVertical"] = 4] = "MirrorVertical";
    ExifOrientation[ExifOrientation["MirrorHorizontalRotate270CW"] = 5] = "MirrorHorizontalRotate270CW";
    ExifOrientation[ExifOrientation["Rotate90CW"] = 6] = "Rotate90CW";
    ExifOrientation[ExifOrientation["MirrorHorizontalRotate90CW"] = 7] = "MirrorHorizontalRotate90CW";
    ExifOrientation[ExifOrientation["Rotate270CW"] = 8] = "Rotate270CW";
})(ExifOrientation || (ExifOrientation = {}));
export var ColorPrimaries;
(function (ColorPrimaries) {
    ColorPrimaries[ColorPrimaries["Reserved"] = 0] = "Reserved";
    ColorPrimaries[ColorPrimaries["Bt709"] = 1] = "Bt709";
    ColorPrimaries[ColorPrimaries["Unknown"] = 2] = "Unknown";
    ColorPrimaries[ColorPrimaries["Bt470M"] = 4] = "Bt470M";
    ColorPrimaries[ColorPrimaries["Bt470Bg"] = 5] = "Bt470Bg";
    ColorPrimaries[ColorPrimaries["Smpte170M"] = 6] = "Smpte170M";
    ColorPrimaries[ColorPrimaries["Smpte240M"] = 7] = "Smpte240M";
    ColorPrimaries[ColorPrimaries["Film"] = 8] = "Film";
    ColorPrimaries[ColorPrimaries["Bt2020"] = 9] = "Bt2020";
    ColorPrimaries[ColorPrimaries["Smpte428"] = 10] = "Smpte428";
    ColorPrimaries[ColorPrimaries["Smpte431"] = 11] = "Smpte431";
    ColorPrimaries[ColorPrimaries["Smpte432"] = 12] = "Smpte432";
    ColorPrimaries[ColorPrimaries["Ebu3213"] = 22] = "Ebu3213";
})(ColorPrimaries || (ColorPrimaries = {}));
export var ColorTransfer;
(function (ColorTransfer) {
    ColorTransfer[ColorTransfer["Reserved"] = 0] = "Reserved";
    ColorTransfer[ColorTransfer["Bt709"] = 1] = "Bt709";
    ColorTransfer[ColorTransfer["Unknown"] = 2] = "Unknown";
    ColorTransfer[ColorTransfer["Bt470M"] = 4] = "Bt470M";
    ColorTransfer[ColorTransfer["Bt470Bg"] = 5] = "Bt470Bg";
    ColorTransfer[ColorTransfer["Smpte170M"] = 6] = "Smpte170M";
    ColorTransfer[ColorTransfer["Smpte240M"] = 7] = "Smpte240M";
    ColorTransfer[ColorTransfer["Linear"] = 8] = "Linear";
    ColorTransfer[ColorTransfer["Log100"] = 9] = "Log100";
    ColorTransfer[ColorTransfer["Log316"] = 10] = "Log316";
    ColorTransfer[ColorTransfer["Iec6196624"] = 11] = "Iec6196624";
    ColorTransfer[ColorTransfer["Bt1361E"] = 12] = "Bt1361E";
    ColorTransfer[ColorTransfer["Iec6196621"] = 13] = "Iec6196621";
    ColorTransfer[ColorTransfer["Bt202010"] = 14] = "Bt202010";
    ColorTransfer[ColorTransfer["Bt202012"] = 15] = "Bt202012";
    ColorTransfer[ColorTransfer["Smpte2084"] = 16] = "Smpte2084";
    ColorTransfer[ColorTransfer["Smpte428"] = 17] = "Smpte428";
    ColorTransfer[ColorTransfer["AribStdB67"] = 18] = "AribStdB67";
})(ColorTransfer || (ColorTransfer = {}));
export var ColorMatrix;
(function (ColorMatrix) {
    ColorMatrix[ColorMatrix["Gbr"] = 0] = "Gbr";
    ColorMatrix[ColorMatrix["Bt709"] = 1] = "Bt709";
    ColorMatrix[ColorMatrix["Unknown"] = 2] = "Unknown";
    ColorMatrix[ColorMatrix["Reserved"] = 3] = "Reserved";
    ColorMatrix[ColorMatrix["Fcc"] = 4] = "Fcc";
    ColorMatrix[ColorMatrix["Bt470Bg"] = 5] = "Bt470Bg";
    ColorMatrix[ColorMatrix["Smpte170M"] = 6] = "Smpte170M";
    ColorMatrix[ColorMatrix["Smpte240M"] = 7] = "Smpte240M";
    ColorMatrix[ColorMatrix["Ycgco"] = 8] = "Ycgco";
    ColorMatrix[ColorMatrix["Bt2020Nc"] = 9] = "Bt2020Nc";
    ColorMatrix[ColorMatrix["Bt2020C"] = 10] = "Bt2020C";
    ColorMatrix[ColorMatrix["Smpte2085"] = 11] = "Smpte2085";
    ColorMatrix[ColorMatrix["ChromaDerivedNc"] = 12] = "ChromaDerivedNc";
    ColorMatrix[ColorMatrix["ChromaDerivedC"] = 13] = "ChromaDerivedC";
    ColorMatrix[ColorMatrix["Ictcp"] = 14] = "Ictcp";
})(ColorMatrix || (ColorMatrix = {}));
export var H264Profile;
(function (H264Profile) {
    H264Profile[H264Profile["ConstrainedBaseline"] = 66] = "ConstrainedBaseline";
    H264Profile[H264Profile["Baseline"] = 66] = "Baseline";
    H264Profile[H264Profile["Main"] = 77] = "Main";
    H264Profile[H264Profile["Extended"] = 88] = "Extended";
    H264Profile[H264Profile["ConstrainedHigh"] = 100] = "ConstrainedHigh";
    H264Profile[H264Profile["ProgressiveHigh"] = 100] = "ProgressiveHigh";
    H264Profile[H264Profile["High"] = 100] = "High";
    H264Profile[H264Profile["High10"] = 110] = "High10";
    H264Profile[H264Profile["High422"] = 122] = "High422";
    H264Profile[H264Profile["High444Predictive"] = 244] = "High444Predictive";
})(H264Profile || (H264Profile = {}));
export var HevcProfile;
(function (HevcProfile) {
    HevcProfile[HevcProfile["Main"] = 1] = "Main";
    HevcProfile[HevcProfile["Main10"] = 2] = "Main10";
    HevcProfile[HevcProfile["MainStillPicture"] = 3] = "MainStillPicture";
    HevcProfile[HevcProfile["Rext"] = 4] = "Rext";
})(HevcProfile || (HevcProfile = {}));
export var Av1Profile;
(function (Av1Profile) {
    Av1Profile[Av1Profile["Main"] = 0] = "Main";
    Av1Profile[Av1Profile["High"] = 1] = "High";
    Av1Profile[Av1Profile["Professional"] = 2] = "Professional";
})(Av1Profile || (Av1Profile = {}));
export var AacProfile;
(function (AacProfile) {
    AacProfile[AacProfile["Main"] = 1] = "Main";
    AacProfile[AacProfile["Lc"] = 2] = "Lc";
    AacProfile[AacProfile["Ssr"] = 3] = "Ssr";
    AacProfile[AacProfile["Ltp"] = 4] = "Ltp";
    AacProfile[AacProfile["HeAac"] = 5] = "HeAac";
    AacProfile[AacProfile["Ld"] = 23] = "Ld";
    AacProfile[AacProfile["HeAacv2"] = 29] = "HeAacv2";
    AacProfile[AacProfile["Eld"] = 39] = "Eld";
    AacProfile[AacProfile["XheAac"] = 42] = "XheAac";
})(AacProfile || (AacProfile = {}));
export var DvProfile;
(function (DvProfile) {
    DvProfile[DvProfile["Dvhe03"] = 3] = "Dvhe03";
    DvProfile[DvProfile["Dvhe04"] = 4] = "Dvhe04";
    DvProfile[DvProfile["Dvhe05"] = 5] = "Dvhe05";
    DvProfile[DvProfile["Dvhe07"] = 7] = "Dvhe07";
    DvProfile[DvProfile["Dvhe08"] = 8] = "Dvhe08";
    DvProfile[DvProfile["Dvav09"] = 9] = "Dvav09";
    DvProfile[DvProfile["Dav110"] = 10] = "Dav110";
})(DvProfile || (DvProfile = {}));
export var DvSignalCompatibility;
(function (DvSignalCompatibility) {
    DvSignalCompatibility[DvSignalCompatibility["None"] = 0] = "None";
    DvSignalCompatibility[DvSignalCompatibility["Hdr10"] = 1] = "Hdr10";
    DvSignalCompatibility[DvSignalCompatibility["Sdr709"] = 2] = "Sdr709";
    DvSignalCompatibility[DvSignalCompatibility["Hlg"] = 4] = "Hlg";
    DvSignalCompatibility[DvSignalCompatibility["Sdr2020"] = 6] = "Sdr2020";
})(DvSignalCompatibility || (DvSignalCompatibility = {}));
export var DatabaseExtension;
(function (DatabaseExtension) {
    DatabaseExtension["Cube"] = "cube";
    DatabaseExtension["EarthDistance"] = "earthdistance";
    DatabaseExtension["Vector"] = "vector";
    DatabaseExtension["VectorChord"] = "vchord";
})(DatabaseExtension || (DatabaseExtension = {}));
export var BootstrapEventPriority;
(function (BootstrapEventPriority) {
    BootstrapEventPriority[BootstrapEventPriority["DatabaseService"] = -200] = "DatabaseService";
    BootstrapEventPriority[BootstrapEventPriority["StorageService"] = -195] = "StorageService";
    BootstrapEventPriority[BootstrapEventPriority["JobService"] = -190] = "JobService";
    BootstrapEventPriority[BootstrapEventPriority["SystemConfig"] = 100] = "SystemConfig";
    BootstrapEventPriority[BootstrapEventPriority["PluginSync"] = 190] = "PluginSync";
    BootstrapEventPriority[BootstrapEventPriority["PluginLoad"] = 200] = "PluginLoad";
})(BootstrapEventPriority || (BootstrapEventPriority = {}));
export var QueueName;
(function (QueueName) {
    QueueName["ThumbnailGeneration"] = "thumbnailGeneration";
    QueueName["MetadataExtraction"] = "metadataExtraction";
    QueueName["VideoConversion"] = "videoConversion";
    QueueName["FaceDetection"] = "faceDetection";
    QueueName["FacialRecognition"] = "facialRecognition";
    QueueName["SmartSearch"] = "smartSearch";
    QueueName["DuplicateDetection"] = "duplicateDetection";
    QueueName["BackgroundTask"] = "backgroundTask";
    QueueName["StorageTemplateMigration"] = "storageTemplateMigration";
    QueueName["Migration"] = "migration";
    QueueName["Search"] = "search";
    QueueName["Sidecar"] = "sidecar";
    QueueName["Library"] = "library";
    QueueName["Notification"] = "notifications";
    QueueName["BackupDatabase"] = "backupDatabase";
    QueueName["Ocr"] = "ocr";
    QueueName["Workflow"] = "workflow";
    QueueName["IntegrityCheck"] = "integrityCheck";
    QueueName["Editor"] = "editor";
})(QueueName || (QueueName = {}));
export const QueueNameSchema = z.enum(QueueName).describe('Queue name').meta({ id: 'QueueName' });
export var QueueJobStatus;
(function (QueueJobStatus) {
    QueueJobStatus["Active"] = "active";
    QueueJobStatus["Failed"] = "failed";
    QueueJobStatus["Complete"] = "completed";
    QueueJobStatus["Delayed"] = "delayed";
    QueueJobStatus["Waiting"] = "waiting";
    QueueJobStatus["Paused"] = "paused";
})(QueueJobStatus || (QueueJobStatus = {}));
export const QueueJobStatusSchema = z.enum(QueueJobStatus).describe('Queue job status').meta({ id: 'QueueJobStatus' });
export var JobName;
(function (JobName) {
    JobName["AssetDelete"] = "AssetDelete";
    JobName["AssetDeleteCheck"] = "AssetDeleteCheck";
    JobName["AssetDetectFacesQueueAll"] = "AssetDetectFacesQueueAll";
    JobName["AssetDetectFaces"] = "AssetDetectFaces";
    JobName["AssetDetectDuplicatesQueueAll"] = "AssetDetectDuplicatesQueueAll";
    JobName["AssetDetectDuplicates"] = "AssetDetectDuplicates";
    JobName["AssetEditThumbnailGeneration"] = "AssetEditThumbnailGeneration";
    JobName["AssetEncodeVideoQueueAll"] = "AssetEncodeVideoQueueAll";
    JobName["AssetEncodeVideo"] = "AssetEncodeVideo";
    JobName["AssetEmptyTrash"] = "AssetEmptyTrash";
    JobName["AssetExtractMetadataQueueAll"] = "AssetExtractMetadataQueueAll";
    JobName["AssetExtractMetadata"] = "AssetExtractMetadata";
    JobName["AssetFileMigration"] = "AssetFileMigration";
    JobName["AssetGenerateThumbnailsQueueAll"] = "AssetGenerateThumbnailsQueueAll";
    JobName["AssetGenerateThumbnails"] = "AssetGenerateThumbnails";
    JobName["AuditTableCleanup"] = "AuditTableCleanup";
    JobName["AuthChallengeCleanup"] = "AuthChallengeCleanup";
    JobName["DatabaseBackup"] = "DatabaseBackup";
    JobName["FacialRecognitionQueueAll"] = "FacialRecognitionQueueAll";
    JobName["FacialRecognition"] = "FacialRecognition";
    JobName["FileDelete"] = "FileDelete";
    JobName["FileMigrationQueueAll"] = "FileMigrationQueueAll";
    JobName["LibraryDeleteCheck"] = "LibraryDeleteCheck";
    JobName["LibraryDelete"] = "LibraryDelete";
    JobName["LibraryRemoveAsset"] = "LibraryRemoveAsset";
    JobName["LibrarySyncAssetsQueueAll"] = "LibraryScanAssetsQueueAll";
    JobName["LibrarySyncAssets"] = "LibrarySyncAssets";
    JobName["LibrarySyncFilesQueueAll"] = "LibrarySyncFilesQueueAll";
    JobName["LibrarySyncFiles"] = "LibrarySyncFiles";
    JobName["LibraryScanQueueAll"] = "LibraryScanQueueAll";
    JobName["HlsSessionCleanup"] = "HlsSessionCleanup";
    JobName["MemoryCleanup"] = "MemoryCleanup";
    JobName["MemoryGenerate"] = "MemoryGenerate";
    JobName["NotificationsCleanup"] = "NotificationsCleanup";
    JobName["NotifyUserSignup"] = "NotifyUserSignup";
    JobName["NotifyAlbumInvite"] = "NotifyAlbumInvite";
    JobName["NotifyAlbumUpdate"] = "NotifyAlbumUpdate";
    JobName["UserDelete"] = "UserDelete";
    JobName["UserDeleteCheck"] = "UserDeleteCheck";
    JobName["UserSyncUsage"] = "UserSyncUsage";
    JobName["PersonCleanup"] = "PersonCleanup";
    JobName["PersonFileMigration"] = "PersonFileMigration";
    JobName["PersonGenerateThumbnail"] = "PersonGenerateThumbnail";
    JobName["SessionCleanup"] = "SessionCleanup";
    JobName["SendMail"] = "SendMail";
    JobName["SidecarQueueAll"] = "SidecarQueueAll";
    JobName["SidecarCheck"] = "SidecarCheck";
    JobName["SidecarWrite"] = "SidecarWrite";
    JobName["SmartSearchQueueAll"] = "SmartSearchQueueAll";
    JobName["SmartSearch"] = "SmartSearch";
    JobName["StorageTemplateMigration"] = "StorageTemplateMigration";
    JobName["StorageTemplateMigrationSingle"] = "StorageTemplateMigrationSingle";
    JobName["TagCleanup"] = "TagCleanup";
    JobName["VersionCheck"] = "VersionCheck";
    JobName["OcrQueueAll"] = "OcrQueueAll";
    JobName["Ocr"] = "Ocr";
    JobName["WorkflowAssetTrigger"] = "WorkflowAssetTrigger";
    JobName["IntegrityUntrackedFilesQueueAll"] = "IntegrityUntrackedFilesQueueAll";
    JobName["IntegrityUntrackedFiles"] = "IntegrityUntrackedFiles";
    JobName["IntegrityUntrackedFilesRefresh"] = "IntegrityUntrackedRefresh";
    JobName["IntegrityMissingFilesQueueAll"] = "IntegrityMissingFilesQueueAll";
    JobName["IntegrityMissingFiles"] = "IntegrityMissingFiles";
    JobName["IntegrityMissingFilesRefresh"] = "IntegrityMissingFilesRefresh";
    JobName["IntegrityChecksumFiles"] = "IntegrityChecksumFiles";
    JobName["IntegrityChecksumFilesRefresh"] = "IntegrityChecksumFilesRefresh";
    JobName["IntegrityDeleteReportType"] = "IntegrityDeleteReportType";
    JobName["IntegrityDeleteReports"] = "IntegrityDeleteReports";
})(JobName || (JobName = {}));
export const JobNameSchema = z.enum(JobName).describe('Job name').meta({ id: 'JobName' });
export var QueueCommand;
(function (QueueCommand) {
    QueueCommand["Start"] = "start";
    QueueCommand["Pause"] = "pause";
    QueueCommand["Resume"] = "resume";
    QueueCommand["Empty"] = "empty";
    QueueCommand["ClearFailed"] = "clear-failed";
})(QueueCommand || (QueueCommand = {}));
export const QueueCommandSchema = z
    .enum(QueueCommand)
    .describe('Queue command to execute')
    .meta({ id: 'QueueCommand' });
export var JobStatus;
(function (JobStatus) {
    JobStatus["Success"] = "success";
    JobStatus["Failed"] = "failed";
    JobStatus["Skipped"] = "skipped";
})(JobStatus || (JobStatus = {}));
export var QueueCleanType;
(function (QueueCleanType) {
    QueueCleanType["Failed"] = "failed";
})(QueueCleanType || (QueueCleanType = {}));
export var VectorIndex;
(function (VectorIndex) {
    VectorIndex["Clip"] = "clip_index";
    VectorIndex["Face"] = "face_index";
})(VectorIndex || (VectorIndex = {}));
export var DatabaseLock;
(function (DatabaseLock) {
    DatabaseLock[DatabaseLock["GeodataImport"] = 100] = "GeodataImport";
    DatabaseLock[DatabaseLock["Migrations"] = 200] = "Migrations";
    DatabaseLock[DatabaseLock["SystemFileMounts"] = 300] = "SystemFileMounts";
    DatabaseLock[DatabaseLock["StorageTemplateMigration"] = 420] = "StorageTemplateMigration";
    DatabaseLock[DatabaseLock["VersionHistory"] = 500] = "VersionHistory";
    DatabaseLock[DatabaseLock["CLIPDimSize"] = 512] = "CLIPDimSize";
    DatabaseLock[DatabaseLock["Library"] = 1337] = "Library";
    DatabaseLock[DatabaseLock["NightlyJobs"] = 600] = "NightlyJobs";
    DatabaseLock[DatabaseLock["PluginImport"] = 666] = "PluginImport";
    DatabaseLock[DatabaseLock["MediaLocation"] = 700] = "MediaLocation";
    DatabaseLock[DatabaseLock["GetSystemConfig"] = 69] = "GetSystemConfig";
    DatabaseLock[DatabaseLock["BackupDatabase"] = 42] = "BackupDatabase";
    DatabaseLock[DatabaseLock["MaintenanceOperation"] = 621] = "MaintenanceOperation";
    DatabaseLock[DatabaseLock["MemoryCreation"] = 777] = "MemoryCreation";
    DatabaseLock[DatabaseLock["IntegrityCheck"] = 67] = "IntegrityCheck";
    DatabaseLock[DatabaseLock["VersionCheck"] = 800] = "VersionCheck";
    DatabaseLock[DatabaseLock["HlsSessionCleanup"] = 850] = "HlsSessionCleanup";
    DatabaseLock[DatabaseLock["FacialRecognition"] = 900] = "FacialRecognition";
    DatabaseLock[DatabaseLock["DuplicateDetection"] = 1000] = "DuplicateDetection";
})(DatabaseLock || (DatabaseLock = {}));
export var MaintenanceAction;
(function (MaintenanceAction) {
    MaintenanceAction["Start"] = "start";
    MaintenanceAction["End"] = "end";
    MaintenanceAction["SelectDatabaseRestore"] = "select_database_restore";
    MaintenanceAction["RestoreDatabase"] = "restore_database";
    MaintenanceAction["Rollback"] = "rollback";
})(MaintenanceAction || (MaintenanceAction = {}));
export const MaintenanceActionSchema = z
    .enum(MaintenanceAction)
    .describe('Maintenance action')
    .meta({ id: 'MaintenanceAction' });
export var ExitCode;
(function (ExitCode) {
    ExitCode[ExitCode["AppRestart"] = 7] = "AppRestart";
})(ExitCode || (ExitCode = {}));
export var SyncRequestType;
(function (SyncRequestType) {
    SyncRequestType["AlbumsV1"] = "AlbumsV1";
    SyncRequestType["AlbumsV2"] = "AlbumsV2";
    SyncRequestType["AlbumUsersV1"] = "AlbumUsersV1";
    SyncRequestType["AlbumToAssetsV1"] = "AlbumToAssetsV1";
    SyncRequestType["AlbumAssetsV1"] = "AlbumAssetsV1";
    SyncRequestType["AlbumAssetsV2"] = "AlbumAssetsV2";
    SyncRequestType["AlbumAssetExifsV1"] = "AlbumAssetExifsV1";
    SyncRequestType["AssetsV1"] = "AssetsV1";
    SyncRequestType["AssetsV2"] = "AssetsV2";
    SyncRequestType["AssetExifsV1"] = "AssetExifsV1";
    SyncRequestType["AssetEditsV1"] = "AssetEditsV1";
    SyncRequestType["AssetMetadataV1"] = "AssetMetadataV1";
    SyncRequestType["AssetOcrV1"] = "AssetOcrV1";
    SyncRequestType["AuthUsersV1"] = "AuthUsersV1";
    SyncRequestType["AuthUsersV2"] = "AuthUsersV2";
    SyncRequestType["MemoriesV1"] = "MemoriesV1";
    SyncRequestType["MemoriesV2"] = "MemoriesV2";
    SyncRequestType["MemoryToAssetsV1"] = "MemoryToAssetsV1";
    SyncRequestType["MemoryToAssetsV2"] = "MemoryToAssetsV2";
    SyncRequestType["PartnersV1"] = "PartnersV1";
    SyncRequestType["PartnerAssetsV1"] = "PartnerAssetsV1";
    SyncRequestType["PartnerAssetsV2"] = "PartnerAssetsV2";
    SyncRequestType["PartnerAssetExifsV1"] = "PartnerAssetExifsV1";
    SyncRequestType["PartnerStacksV1"] = "PartnerStacksV1";
    SyncRequestType["StacksV1"] = "StacksV1";
    SyncRequestType["UsersV1"] = "UsersV1";
    SyncRequestType["PeopleV1"] = "PeopleV1";
    SyncRequestType["AssetFacesV1"] = "AssetFacesV1";
    SyncRequestType["AssetFacesV2"] = "AssetFacesV2";
    SyncRequestType["AssetFacesV3"] = "AssetFacesV3";
    SyncRequestType["UserMetadataV1"] = "UserMetadataV1";
})(SyncRequestType || (SyncRequestType = {}));
export const SyncRequestTypeSchema = z
    .enum(SyncRequestType)
    .describe('Sync request type')
    .meta({ id: 'SyncRequestType' });
export var SyncEntityType;
(function (SyncEntityType) {
    SyncEntityType["AuthUserV1"] = "AuthUserV1";
    SyncEntityType["AuthUserV2"] = "AuthUserV2";
    SyncEntityType["UserV1"] = "UserV1";
    SyncEntityType["UserDeleteV1"] = "UserDeleteV1";
    SyncEntityType["AssetV1"] = "AssetV1";
    SyncEntityType["AssetV2"] = "AssetV2";
    SyncEntityType["AssetDeleteV1"] = "AssetDeleteV1";
    SyncEntityType["AssetExifV1"] = "AssetExifV1";
    SyncEntityType["AssetEditV1"] = "AssetEditV1";
    SyncEntityType["AssetEditDeleteV1"] = "AssetEditDeleteV1";
    SyncEntityType["AssetMetadataV1"] = "AssetMetadataV1";
    SyncEntityType["AssetMetadataDeleteV1"] = "AssetMetadataDeleteV1";
    SyncEntityType["AssetOcrV1"] = "AssetOcrV1";
    SyncEntityType["AssetOcrDeleteV1"] = "AssetOcrDeleteV1";
    SyncEntityType["PartnerV1"] = "PartnerV1";
    SyncEntityType["PartnerDeleteV1"] = "PartnerDeleteV1";
    SyncEntityType["PartnerAssetV1"] = "PartnerAssetV1";
    SyncEntityType["PartnerAssetV2"] = "PartnerAssetV2";
    SyncEntityType["PartnerAssetBackfillV1"] = "PartnerAssetBackfillV1";
    SyncEntityType["PartnerAssetBackfillV2"] = "PartnerAssetBackfillV2";
    SyncEntityType["PartnerAssetDeleteV1"] = "PartnerAssetDeleteV1";
    SyncEntityType["PartnerAssetExifV1"] = "PartnerAssetExifV1";
    SyncEntityType["PartnerAssetExifBackfillV1"] = "PartnerAssetExifBackfillV1";
    SyncEntityType["PartnerStackBackfillV1"] = "PartnerStackBackfillV1";
    SyncEntityType["PartnerStackDeleteV1"] = "PartnerStackDeleteV1";
    SyncEntityType["PartnerStackV1"] = "PartnerStackV1";
    SyncEntityType["AlbumV1"] = "AlbumV1";
    SyncEntityType["AlbumV2"] = "AlbumV2";
    SyncEntityType["AlbumDeleteV1"] = "AlbumDeleteV1";
    SyncEntityType["AlbumUserV1"] = "AlbumUserV1";
    SyncEntityType["AlbumUserBackfillV1"] = "AlbumUserBackfillV1";
    SyncEntityType["AlbumUserDeleteV1"] = "AlbumUserDeleteV1";
    SyncEntityType["AlbumAssetCreateV1"] = "AlbumAssetCreateV1";
    SyncEntityType["AlbumAssetCreateV2"] = "AlbumAssetCreateV2";
    SyncEntityType["AlbumAssetUpdateV1"] = "AlbumAssetUpdateV1";
    SyncEntityType["AlbumAssetUpdateV2"] = "AlbumAssetUpdateV2";
    SyncEntityType["AlbumAssetBackfillV1"] = "AlbumAssetBackfillV1";
    SyncEntityType["AlbumAssetBackfillV2"] = "AlbumAssetBackfillV2";
    SyncEntityType["AlbumAssetExifCreateV1"] = "AlbumAssetExifCreateV1";
    SyncEntityType["AlbumAssetExifUpdateV1"] = "AlbumAssetExifUpdateV1";
    SyncEntityType["AlbumAssetExifBackfillV1"] = "AlbumAssetExifBackfillV1";
    SyncEntityType["AlbumToAssetV1"] = "AlbumToAssetV1";
    SyncEntityType["AlbumToAssetDeleteV1"] = "AlbumToAssetDeleteV1";
    SyncEntityType["AlbumToAssetBackfillV1"] = "AlbumToAssetBackfillV1";
    SyncEntityType["MemoryV1"] = "MemoryV1";
    SyncEntityType["MemoryV2"] = "MemoryV2";
    SyncEntityType["MemoryDeleteV1"] = "MemoryDeleteV1";
    SyncEntityType["MemoryToAssetV1"] = "MemoryToAssetV1";
    SyncEntityType["MemoryToAssetV2"] = "MemoryToAssetV2";
    SyncEntityType["MemoryToAssetDeleteV1"] = "MemoryToAssetDeleteV1";
    SyncEntityType["StackV1"] = "StackV1";
    SyncEntityType["StackDeleteV1"] = "StackDeleteV1";
    SyncEntityType["PersonV1"] = "PersonV1";
    SyncEntityType["PersonDeleteV1"] = "PersonDeleteV1";
    SyncEntityType["AssetFaceV1"] = "AssetFaceV1";
    SyncEntityType["AssetFaceV2"] = "AssetFaceV2";
    SyncEntityType["AssetFaceV3"] = "AssetFaceV3";
    SyncEntityType["AssetFaceDeleteV1"] = "AssetFaceDeleteV1";
    SyncEntityType["UserMetadataV1"] = "UserMetadataV1";
    SyncEntityType["UserMetadataDeleteV1"] = "UserMetadataDeleteV1";
    SyncEntityType["SyncAckV1"] = "SyncAckV1";
    SyncEntityType["SyncResetV1"] = "SyncResetV1";
    SyncEntityType["SyncCompleteV1"] = "SyncCompleteV1";
})(SyncEntityType || (SyncEntityType = {}));
export const SyncEntityTypeSchema = z.enum(SyncEntityType).describe('Sync entity type').meta({ id: 'SyncEntityType' });
export var NotificationLevel;
(function (NotificationLevel) {
    NotificationLevel["Success"] = "success";
    NotificationLevel["Error"] = "error";
    NotificationLevel["Warning"] = "warning";
    NotificationLevel["Info"] = "info";
})(NotificationLevel || (NotificationLevel = {}));
export const NotificationLevelSchema = z
    .enum(NotificationLevel)
    .describe('Notification level')
    .meta({ id: 'NotificationLevel' });
export var NotificationType;
(function (NotificationType) {
    NotificationType["JobFailed"] = "JobFailed";
    NotificationType["BackupFailed"] = "BackupFailed";
    NotificationType["SystemMessage"] = "SystemMessage";
    NotificationType["AlbumInvite"] = "AlbumInvite";
    NotificationType["AlbumUpdate"] = "AlbumUpdate";
    NotificationType["ClusterGroupRequest"] = "ClusterGroupRequest";
    NotificationType["Custom"] = "Custom";
})(NotificationType || (NotificationType = {}));
export const NotificationTypeSchema = z
    .enum(NotificationType)
    .describe('Notification type')
    .meta({ id: 'NotificationType' });
export var OAuthTokenEndpointAuthMethod;
(function (OAuthTokenEndpointAuthMethod) {
    OAuthTokenEndpointAuthMethod["ClientSecretPost"] = "client_secret_post";
    OAuthTokenEndpointAuthMethod["ClientSecretBasic"] = "client_secret_basic";
})(OAuthTokenEndpointAuthMethod || (OAuthTokenEndpointAuthMethod = {}));
export const OAuthTokenEndpointAuthMethodSchema = z
    .enum(OAuthTokenEndpointAuthMethod)
    .describe('OAuth token endpoint auth method')
    .meta({ id: 'OAuthTokenEndpointAuthMethod' });
export var AssetVisibility;
(function (AssetVisibility) {
    AssetVisibility["Archive"] = "archive";
    AssetVisibility["Timeline"] = "timeline";
    AssetVisibility["Hidden"] = "hidden";
    AssetVisibility["Locked"] = "locked";
})(AssetVisibility || (AssetVisibility = {}));
export const AssetVisibilitySchema = z
    .enum(AssetVisibility)
    .describe('Asset visibility')
    .meta({ id: 'AssetVisibility' });
export var ReleaseChannel;
(function (ReleaseChannel) {
    ReleaseChannel["Stable"] = "stable";
    ReleaseChannel["ReleaseCandidate"] = "releaseCandidate";
})(ReleaseChannel || (ReleaseChannel = {}));
export const ReleaseChannelSchema = z.enum(ReleaseChannel).describe('Release channel').meta({ id: 'ReleaseChannel' });
export var CronJob;
(function (CronJob) {
    CronJob["LibraryScan"] = "LibraryScan";
    CronJob["NightlyJobs"] = "NightlyJobs";
    CronJob["VersionCheck"] = "VersionCheck";
})(CronJob || (CronJob = {}));
export var ConfigVisibility;
(function (ConfigVisibility) {
    ConfigVisibility["Public"] = "Public";
    ConfigVisibility["User"] = "User";
    ConfigVisibility["Admin"] = "Admin";
})(ConfigVisibility || (ConfigVisibility = {}));
export var ApiTag;
(function (ApiTag) {
    ApiTag["Activities"] = "Activities";
    ApiTag["Albums"] = "Albums";
    ApiTag["ApiKeys"] = "API keys";
    ApiTag["Authentication"] = "Authentication";
    ApiTag["AuthenticationAdmin"] = "Authentication (admin)";
    ApiTag["Assets"] = "Assets";
    ApiTag["AssetFiles"] = "Asset files";
    ApiTag["ConfigUser"] = "Config (user)";
    ApiTag["ConfigAdmin"] = "Config (admin)";
    ApiTag["ConfigPublic"] = "Config (public)";
    ApiTag["DatabaseBackups"] = "Database Backups (admin)";
    ApiTag["Deprecated"] = "Deprecated";
    ApiTag["Download"] = "Download";
    ApiTag["Duplicates"] = "Duplicates";
    ApiTag["Faces"] = "Faces";
    ApiTag["Integrity"] = "Integrity (admin)";
    ApiTag["Jobs"] = "Jobs";
    ApiTag["Libraries"] = "Libraries";
    ApiTag["Maintenance"] = "Maintenance (admin)";
    ApiTag["Map"] = "Map";
    ApiTag["Memories"] = "Memories";
    ApiTag["Notifications"] = "Notifications";
    ApiTag["NotificationsAdmin"] = "Notifications (admin)";
    ApiTag["ClusterGroups"] = "Cluster groups";
    ApiTag["Partners"] = "Partners";
    ApiTag["Passkeys"] = "Passkeys";
    ApiTag["People"] = "People";
    ApiTag["Plugins"] = "Plugins";
    ApiTag["Queues"] = "Queues";
    ApiTag["Search"] = "Search";
    ApiTag["Server"] = "Server";
    ApiTag["Sessions"] = "Sessions";
    ApiTag["SharedLinks"] = "Shared links";
    ApiTag["Stacks"] = "Stacks";
    ApiTag["Sync"] = "Sync";
    ApiTag["SystemConfig"] = "System config";
    ApiTag["SystemMetadata"] = "System metadata";
    ApiTag["Tags"] = "Tags";
    ApiTag["Timeline"] = "Timeline";
    ApiTag["Trash"] = "Trash";
    ApiTag["UsersAdmin"] = "Users (admin)";
    ApiTag["Users"] = "Users";
    ApiTag["Views"] = "Views";
    ApiTag["Workflows"] = "Workflows";
})(ApiTag || (ApiTag = {}));
export const WorkflowTriggerSchema = z
    .enum(WorkflowTrigger)
    .describe('Plugin trigger type')
    .meta({ id: 'WorkflowTrigger' });
export var WorkflowType;
(function (WorkflowType) {
    WorkflowType["AssetV1"] = "AssetV1";
})(WorkflowType || (WorkflowType = {}));
export const WorkflowTypeSchema = z.enum(WorkflowType).describe('Workflow type').meta({ id: 'WorkflowType' });
export var CalendarHeatmapType;
(function (CalendarHeatmapType) {
    CalendarHeatmapType["Upload"] = "Upload";
    CalendarHeatmapType["Taken"] = "Taken";
})(CalendarHeatmapType || (CalendarHeatmapType = {}));
export var WorkflowResult;
(function (WorkflowResult) {
    WorkflowResult["Completed"] = "completed";
    WorkflowResult["Halted"] = "halted";
    WorkflowResult["Error"] = "error";
})(WorkflowResult || (WorkflowResult = {}));
export const WorkflowResultSchema = z
    .enum(WorkflowResult)
    .describe('Workflow run result')
    .meta({ id: 'WorkflowResult' });
export var SearchOrderField;
(function (SearchOrderField) {
    SearchOrderField["FileCreatedAt"] = "fileCreatedAt";
    SearchOrderField["LocalDateTime"] = "localDateTime";
    SearchOrderField["FileSizeInBytes"] = "fileSizeInBytes";
    SearchOrderField["Rating"] = "rating";
})(SearchOrderField || (SearchOrderField = {}));
export const SearchOrderFieldSchema = z.enum(SearchOrderField).meta({ id: 'SearchOrderField' });
export var ServerFeatureLevel;
(function (ServerFeatureLevel) {
    ServerFeatureLevel[ServerFeatureLevel["FeatureLevel"] = 1] = "FeatureLevel";
    ServerFeatureLevel[ServerFeatureLevel["Passkeys"] = 2] = "Passkeys";
})(ServerFeatureLevel || (ServerFeatureLevel = {}));
export const ServerFeatureLevelSchema = z
    .enum(ServerFeatureLevel)
    .describe('Server feature level')
    .meta({
    id: 'ServerFeatureLevel',
    ...asIntegerEnum(ServerFeatureLevel),
});
//# sourceMappingURL=enum.js.map
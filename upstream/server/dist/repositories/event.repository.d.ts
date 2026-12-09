import { ModuleRef } from '@nestjs/core';
import { Socket } from 'socket.io';
import { Asset } from "../database.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { SystemConfig } from "../dtos/config.dto.js";
import { JobStatus, QueueName, UserAvatarColor, UserStatus } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
import type { JobItem, JobSource, UploadFile } from "../types.js";
type EventMap = {
    AppBootstrap: [];
    AppShutdown: [];
    AppRestart: [AppRestartEvent];
    ConfigInit: [{
        newConfig: SystemConfig;
    }];
    ConfigUpdate: [
        {
            newConfig: SystemConfig;
            oldConfig: SystemConfig;
        }
    ];
    ConfigValidate: [{
        newConfig: SystemConfig;
        oldConfig: SystemConfig;
    }];
    AlbumUpdate: [{
        id: string;
        userIds: string[];
        recipientIds: string[];
    }];
    AlbumInvite: [{
        id: string;
        userId: string;
        senderName: string;
    }];
    ClusterGroupRequest: [{
        clusterGroupId: string;
        userId: string;
        senderName: string;
    }];
    AssetCreate: [{
        asset: Pick<Asset, 'id' | 'ownerId'>;
        file?: UploadFile;
    }];
    AssetTag: [{
        assetId: string;
        userId: string;
    }];
    AssetUntag: [{
        assetId: string;
    }];
    AssetHide: [{
        assetId: string;
        userId: string;
    }];
    AssetShow: [{
        assetId: string;
        userId: string;
    }];
    AssetTrash: [{
        assetId: string;
        userId: string;
    }];
    AssetDelete: [{
        assetId: string;
        userId: string;
    }];
    AssetMetadataExtracted: [{
        assetId: string;
        userId: string;
        source?: JobSource;
    }];
    AssetOcrExtracted: [{
        assetId: string;
        userId: string;
    }];
    AssetTrashAll: [{
        assetIds: string[];
        userId: string;
    }];
    AssetDeleteAll: [{
        assetIds: string[];
        userId: string;
    }];
    AssetRestoreAll: [{
        assetIds: string[];
        userId: string;
    }];
    JobRun: [QueueName, JobItem];
    JobStart: [QueueName, JobItem];
    JobComplete: [QueueName, JobItem];
    JobSuccess: [JobSuccessEvent];
    JobError: [JobErrorEvent];
    LibraryCreate: [];
    LibraryUpdate: [];
    LibraryDelete: [];
    QueueStart: [QueueStartEvent];
    SessionDelete: [{
        sessionId: string;
    }];
    StackCreate: [{
        stackId: string;
        userId: string;
    }];
    StackUpdate: [{
        stackId: string;
        userId: string;
    }];
    StackDelete: [{
        stackId: string;
        userId: string;
    }];
    StackDeleteAll: [{
        stackIds: string[];
        userId: string;
    }];
    UserSignup: [{
        notify: boolean;
        id: string;
        password?: string;
    }];
    UserCreate: [UserEvent];
    UserTrash: [UserEvent];
    UserDelete: [UserEvent];
    UserRestore: [UserEvent];
    AuthChangePassword: [{
        userId: string;
        currentSessionId?: string;
        invalidateSessions?: boolean;
    }];
    HlsSegmentRequest: [{
        sessionId: string;
        assetId: string;
        variantIndex: number;
        segmentIndex: number;
    }];
    HlsSegmentResult: [{
        sessionId: string;
        variantIndex: number;
        segmentIndex: number;
        error?: string;
    }];
    HlsHeartbeat: [{
        sessionId: string;
        variantIndex?: number;
        segmentIndex?: number;
    }];
    HlsSessionRequest: [{
        sessionId: string;
        assetId: string;
        ownerId: string;
    }];
    HlsSessionResult: [{
        sessionId: string;
        error?: string;
    }];
    HlsSessionEnd: [{
        sessionId: string;
    }];
    WebsocketConnect: [{
        userId: string;
    }];
};
export type AppRestartEvent = {
    isMaintenanceMode: boolean;
};
type JobSuccessEvent = {
    job: JobItem;
    response?: JobStatus;
};
type JobErrorEvent = {
    job: JobItem;
    error: Error | any;
};
type QueueStartEvent = {
    name: QueueName;
};
type UserEvent = {
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    status: UserStatus;
    email: string;
    profileImagePath: string;
    isAdmin: boolean;
    shouldChangePassword: boolean;
    avatarColor: UserAvatarColor | null;
    oauthId: string | null;
    storageLabel: string | null;
    quotaSizeInBytes: number | null;
    quotaUsageInBytes: number;
    profileChangedAt: Date;
};
export type EmitEvent = keyof EventMap;
export type EmitHandler<T extends EmitEvent> = (...args: ArgsOf<T>) => Promise<void> | void;
export type ArgOf<T extends EmitEvent> = EventMap[T][0];
export type ArgsOf<T extends EmitEvent> = EventMap[T];
export type EventItem<T extends EmitEvent> = {
    event: T;
    handler: EmitHandler<T>;
    server: boolean;
};
export type AuthFn = (client: Socket) => Promise<AuthDto>;
export declare class EventRepository {
    private moduleRef;
    private configRepository;
    private logger;
    private emitHandlers;
    constructor(moduleRef: ModuleRef, configRepository: ConfigRepository, logger: LoggingRepository);
    setup({ services }: {
        services: (new (...args: any[]) => unknown)[];
    }): void;
    private addHandler;
    emit<T extends EmitEvent>(event: T, ...args: ArgsOf<T>): Promise<void>;
    onEvent<T extends EmitEvent>(event: {
        name: T;
        args: ArgsOf<T>;
        server: boolean;
    }): Promise<void>;
}
export {};

import { OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { AssetResponseDto } from "../dtos/asset-response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { NotificationDto } from "../dtos/notification.dto.js";
import { ReleaseEventV1, ServerVersionResponseDto } from "../dtos/server.dto.js";
import { SyncAssetEditV1, SyncAssetExifV1, SyncAssetV2 } from "../dtos/sync.dto.js";
import { EventRepository, type AppRestartEvent, type ArgsOf } from "./event.repository.js";
import { LoggingRepository } from "./logging.repository.js";
export declare const serverEvents: readonly ["ConfigUpdate", "AppRestart", "LibraryCreate", "LibraryUpdate", "LibraryDelete", "HlsSegmentRequest", "HlsSegmentResult", "HlsHeartbeat", "HlsSessionRequest", "HlsSessionResult", "HlsSessionEnd"];
export type ServerEvents = (typeof serverEvents)[number];
export interface ClientEventMap {
    on_upload_success: [AssetResponseDto];
    on_user_delete: [string];
    on_asset_delete: [string];
    on_asset_trash: [string[]];
    on_asset_update: [AssetResponseDto];
    on_asset_hidden: [string];
    on_asset_restore: [string[]];
    on_asset_stack_update: string[];
    on_album_update: [string];
    on_person_thumbnail: [string];
    on_server_version: [ServerVersionResponseDto];
    on_config_update: [];
    on_new_release: [ReleaseEventV1];
    on_notification: [NotificationDto];
    on_session_delete: [string];
    AssetUploadReadyV2: [{
        asset: SyncAssetV2;
        exif: SyncAssetExifV1;
    }];
    AppRestartV1: [AppRestartEvent];
    AssetEditReadyV2: [{
        asset: SyncAssetV2;
        edit: SyncAssetEditV1[];
    }];
}
export type AuthFn = (client: Socket) => Promise<AuthDto>;
export declare class WebsocketRepository implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit {
    private eventRepository;
    private logger;
    private authFn?;
    private server?;
    constructor(eventRepository: EventRepository, logger: LoggingRepository);
    afterInit(server: Server): void;
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): Promise<void>;
    clientSend<T extends keyof ClientEventMap>(event: T, room: string, ...data: ClientEventMap[T]): void;
    clientBroadcast<T extends keyof ClientEventMap>(event: T, ...data: ClientEventMap[T]): void;
    serverSend<T extends ServerEvents>(event: T, ...args: ArgsOf<T>): void;
    setAuthFn(fn: (client: Socket) => Promise<AuthDto>): void;
    private authenticate;
}

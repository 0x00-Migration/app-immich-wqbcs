import { JobStatus } from "../enum.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
export declare class VersionService extends BaseService {
    onBootstrap(): Promise<void>;
    getVersion(): {
        major: number;
        minor: number;
        patch: number;
        prerelease: number | null;
        featureLevel: number;
    };
    getVersionHistory(): Promise<{
        id: string;
        createdAt: Date;
        version: string;
    }[]>;
    onConfigUpdate({ oldConfig, newConfig }: ArgOf<'ConfigUpdate'>): Promise<void>;
    handleQueueVersionCheck(): Promise<void>;
    handleVersionCheck(): Promise<JobStatus>;
    onWebsocketConnection({ userId }: ArgOf<'WebsocketConnect'>): Promise<void>;
}

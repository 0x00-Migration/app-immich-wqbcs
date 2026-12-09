import { JobName, JobStatus } from "../enum.js";
import type { ArgOf } from "../repositories/event.repository.js";
import { BaseService } from "./base.service.js";
import type { JobOf } from "../types.js";
export declare class WorkflowExecutionService extends BaseService {
    private jwtSecret;
    onPluginSync(): Promise<void>;
    onPluginLoad(): Promise<void>;
    private getPluginKey;
    private wrap;
    private importFolders;
    private importFolder;
    private validate;
    private sign;
    onAssetCreate({ asset: { ownerId: userId, id: assetId } }: ArgOf<'AssetCreate'>): Promise<void>;
    onAssetMetadataExtracted({ userId, assetId, source }: ArgOf<'AssetMetadataExtracted'>): Promise<void> | undefined;
    onAssetOcrExtracted({ userId, assetId }: ArgOf<'AssetOcrExtracted'>): Promise<void>;
    onAssetTagged({ assetId, userId }: ArgOf<'AssetTag'>): Promise<void>;
    private onAssetTrigger;
    handleAssetTrigger({ workflowId, assetId, trigger }: JobOf<JobName.WorkflowAssetTrigger>): Promise<JobStatus.Failed | undefined>;
    private execute;
}

import { WorkflowTrigger } from '@immich/plugin-sdk';
import type { Insertable, Kysely, Updateable } from 'kysely';
import { WorkflowGetLogsDto, WorkflowSearchDto } from "../dtos/workflow.dto.js";
import { DB } from "../schema/index.js";
import { WorkflowLogTable } from "../schema/tables/workflow-log.table.js";
import { WorkflowStepTable } from "../schema/tables/workflow-step.table.js";
import { WorkflowTable } from "../schema/tables/workflow.table.js";
export type WorkflowStepUpsert = Omit<Insertable<WorkflowStepTable>, 'workflowId' | 'order'>;
export declare class WorkflowRepository {
    private db;
    constructor(db: Kysely<DB>);
    private queryBuilder;
    search(dto: WorkflowSearchDto & {
        userId?: string;
    }): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        trigger: WorkflowTrigger;
        name: string | null;
        enabled: boolean;
        updatedAt: Date;
        logging: boolean;
        steps: {
            enabled: boolean;
            config: import("@immich/plugin-sdk").WorkflowStepConfig | null;
            pluginName: string;
            methodName: string;
        }[];
    }[]>;
    get(id: string): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        trigger: WorkflowTrigger;
        name: string | null;
        enabled: boolean;
        updatedAt: Date;
        logging: boolean;
        steps: {
            enabled: boolean;
            config: import("@immich/plugin-sdk").WorkflowStepConfig | null;
            pluginName: string;
            methodName: string;
        }[];
    } | undefined>;
    getForWorkflowRun(id: string): Promise<{
        id: string;
        trigger: WorkflowTrigger;
        name: string | null;
        logging: boolean;
        steps: {
            id: string;
            config: import("@immich/plugin-sdk").WorkflowStepConfig | null;
            hostFunctions: boolean;
            allowedHosts: string[];
            methodName: string;
            pluginId: string;
            types: import("../enum.js").WorkflowType[];
        }[];
    } | undefined>;
    create(dto: Insertable<WorkflowTable>, steps?: WorkflowStepUpsert[]): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        trigger: WorkflowTrigger;
        name: string | null;
        enabled: boolean;
        updatedAt: Date;
        logging: boolean;
        steps: {
            enabled: boolean;
            config: import("@immich/plugin-sdk").WorkflowStepConfig | null;
            pluginName: string;
            methodName: string;
        }[];
    }>;
    update(id: string, dto: Updateable<WorkflowTable>, steps?: WorkflowStepUpsert[]): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        trigger: WorkflowTrigger;
        name: string | null;
        enabled: boolean;
        updatedAt: Date;
        logging: boolean;
        steps: {
            enabled: boolean;
            config: import("@immich/plugin-sdk").WorkflowStepConfig | null;
            pluginName: string;
            methodName: string;
        }[];
    }>;
    getLogs(id: string, dto: WorkflowGetLogsDto): Promise<{
        id: string;
        createdAt: Date;
        workflowId: string;
        result: import("../enum.js").WorkflowResult;
        triggerDataId: string | null;
        workflowStepId: string | null;
        step: {
            order: number;
            pluginId: string;
            methodName: string;
        } | null;
    }[]>;
    log(dto: Insertable<WorkflowLogTable>): Promise<import("kysely").InsertResult[]>;
    updateStep(id: string, dto: Updateable<WorkflowStepTable>): Promise<void>;
    private replaceAndReturn;
    delete(id: string): Promise<void>;
    getForAssetV1(assetId: string, trigger: WorkflowTrigger): Promise<{
        id: string;
        type: import("../enum.js").AssetType;
        createdAt: Date;
        fileCreatedAt: Date;
        localDateTime: Date;
        updatedAt: Date;
        ownerId: string;
        visibility: import("../enum.js").AssetVisibility;
        originalPath: string;
        fileModifiedAt: Date;
        isFavorite: boolean;
        duration: number | null;
        checksum: Buffer<ArrayBufferLike>;
        livePhotoVideoId: string | null;
        originalFileName: string;
        isOffline: boolean;
        libraryId: string | null;
        isExternal: boolean;
        deletedAt: Date | null;
        stackId: string | null;
        duplicateId: string | null;
        status: import("../enum.js").AssetStatus;
        isEdited: boolean;
        tags: {
            id: string;
            value: string;
            createdAt: string;
            updatedAt: string;
            color: string | null;
            parentId: string | null;
        }[];
        exifInfo: {
            description: string | null;
            rating: number | null;
            updatedAt: string | null;
            colorspace: string | null;
            tags: string[] | null;
            make: string | null;
            model: string | null;
            exifImageWidth: number | null;
            exifImageHeight: number | null;
            fileSizeInByte: number | null;
            orientation: string | null;
            dateTimeOriginal: string | null;
            modifyDate: string | null;
            lensModel: string | null;
            fNumber: number | null;
            focalLength: number | null;
            iso: number | null;
            latitude: number | null;
            longitude: number | null;
            city: string | null;
            state: string | null;
            country: string | null;
            fps: number | null;
            exposureTime: string | null;
            livePhotoCID: string | null;
            timeZone: string | null;
            projectionType: string | null;
            profileDescription: string | null;
            bitsPerSample: number | null;
            autoStackId: string | null;
        } | null;
        ocr: {
            text: string;
            boxScore: number;
            textScore: number;
        }[];
    }>;
}

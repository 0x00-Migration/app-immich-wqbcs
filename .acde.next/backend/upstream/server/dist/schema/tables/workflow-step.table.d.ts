import { WorkflowStepConfig } from '@immich/plugin-sdk';
import { type Generated } from '@immich/sql-tools';
export declare class WorkflowStepTable {
    id: Generated<string>;
    enabled: boolean;
    workflowId: string;
    pluginMethodId: string;
    config: WorkflowStepConfig | null;
    order: number;
}

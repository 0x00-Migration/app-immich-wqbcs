import { Timestamp, type Generated } from '@immich/sql-tools';
import { WorkflowResult } from "../../enum.js";
export declare class WorkflowLogTable {
    id: Generated<string>;
    createdAt: Generated<Timestamp>;
    workflowId: string;
    result: WorkflowResult;
    workflowStepId: string | null;
    triggerDataId: string | null;
    runId: string;
}

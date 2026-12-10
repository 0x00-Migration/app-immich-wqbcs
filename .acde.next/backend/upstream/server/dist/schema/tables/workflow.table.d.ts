import { WorkflowTrigger } from '@immich/plugin-sdk';
import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class WorkflowTable {
    id: Generated<string>;
    ownerId: string;
    trigger: WorkflowTrigger;
    name: string | null;
    description: string | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
    enabled: Generated<boolean>;
    logging: Generated<boolean>;
}

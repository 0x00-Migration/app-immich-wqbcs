import { type Generated } from '@immich/sql-tools';
import { JsonSchemaDto } from "../../dtos/json-schema.dto.js";
import { WorkflowType } from "../../enum.js";
export declare class PluginMethodTable {
    id: Generated<string>;
    pluginId: string;
    name: string;
    title: string;
    description: string;
    types: Generated<WorkflowType[]>;
    hostFunctions: Generated<boolean>;
    allowedHosts: Generated<string[]>;
    schema: JsonSchemaDto | null;
    uiHints: Generated<string[]>;
}

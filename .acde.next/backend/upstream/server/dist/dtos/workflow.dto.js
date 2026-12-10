import * as openapi from "@nestjs/swagger";
import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { WorkflowResultSchema, WorkflowTriggerSchema, WorkflowTypeSchema } from "../enum.js";
import { isoDatetimeToDate } from "../validation.js";
const WorkflowTriggerResponseSchema = z
    .object({
    trigger: WorkflowTriggerSchema.describe('Trigger type'),
    types: z.array(WorkflowTypeSchema).describe('Workflow types'),
})
    .meta({ id: 'WorkflowTriggerResponseDto' });
const WorkflowSearchSchema = z
    .object({
    id: z.uuidv4().optional().describe('Workflow ID'),
    trigger: WorkflowTriggerSchema.optional().describe('Workflow trigger type'),
    name: z.string().optional().describe('Workflow name'),
    description: z.string().optional().describe('Workflow description'),
    enabled: z.boolean().optional().describe('Workflow enabled'),
    logging: z.boolean().optional().describe('Workflow logs run results'),
})
    .meta({ id: 'WorkflowSearchDto' });
const WorkflowStepSchema = z
    .object({
    method: z.string().describe('Step plugin method'),
    config: z.record(z.string(), z.unknown()).nullable().describe('Step configuration'),
    enabled: z.boolean().optional().describe('Step is enabled'),
})
    .meta({ id: 'WorkflowStepDto' });
const WorkflowShareStepSchema = z
    .object({
    method: z.string().describe('Step plugin method'),
    config: z.record(z.string(), z.unknown()).nullable().describe('Step configuration'),
    enabled: z.boolean().optional().describe('Step is enabled'),
})
    .meta({ id: 'WorkflowShareStepDto' });
const WorkflowCreateSchema = z
    .object({
    trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
    name: z.string().nullable().optional().describe('Workflow name'),
    description: z.string().nullable().optional().describe('Workflow description'),
    enabled: z.boolean().optional().describe('Workflow enabled'),
    logging: z.boolean().optional().describe('Workflow logs run results'),
    steps: z.array(WorkflowStepSchema).optional(),
})
    .meta({ id: 'WorkflowCreateDto' });
const WorkflowUpdateSchema = z
    .object({
    trigger: WorkflowTriggerSchema.optional().describe('Workflow trigger type'),
    name: z.string().nullable().optional().describe('Workflow name'),
    description: z.string().nullable().optional().describe('Workflow description'),
    enabled: z.boolean().optional().describe('Workflow enabled'),
    logging: z.boolean().optional().describe('Workflow logs run results'),
    steps: z.array(WorkflowStepSchema).optional(),
})
    .meta({ id: 'WorkflowUpdateDto' });
const WorkflowResponseSchema = z
    .object({
    id: z.uuidv4().describe('Workflow ID'),
    trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
    name: z.string().nullable().describe('Workflow name'),
    description: z.string().nullable().describe('Workflow description'),
    createdAt: z.string().describe('Creation date'),
    updatedAt: z.string().describe('Update date'),
    enabled: z.boolean().describe('Workflow enabled'),
    logging: z.boolean().describe('Workflow logs run results'),
    steps: z.array(WorkflowStepSchema).describe('Workflow steps'),
})
    .meta({ id: 'WorkflowResponseDto' });
const WorkflowShareResponseSchema = z
    .object({
    trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
    name: z.string().nullable().describe('Workflow name'),
    description: z.string().nullable().describe('Workflow description'),
    steps: z.array(WorkflowShareStepSchema).describe('Workflow steps'),
})
    .meta({ id: 'WorkflowShareResponseDto' });
const WorkflowLogEntrySchema = z
    .object({
    id: z.uuidv4().describe('Workflow log entry ID'),
    at: isoDatetimeToDate.describe('Workflow run date/time'),
    result: WorkflowResultSchema.describe('Workflow run result'),
    triggerDataId: z.uuid().optional().describe('Workflow trigger data ID'),
    lastStep: z
        .object({
        method: z.string().describe('Method of the step'),
        index: z.int().positive().describe('Index of the step in the workflow'),
    })
        .optional()
        .describe('Last step ran, if the workflow ended early'),
})
    .meta({ id: 'WorkflowLogEntryDto' });
const WorkflowGetLogsSchema = z.object({
    result: WorkflowResultSchema.optional().describe('Filter by run result'),
    before: isoDatetimeToDate.optional().describe('Filter by runs before a date/time'),
    limit: z.coerce.number().int().positive().default(50).describe('Maximum number of logs'),
});
export class WorkflowTriggerResponseDto extends createZodDto(WorkflowTriggerResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class WorkflowSearchDto extends createZodDto(WorkflowSearchSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class WorkflowCreateDto extends createZodDto(WorkflowCreateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class WorkflowUpdateDto extends createZodDto(WorkflowUpdateSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class WorkflowResponseDto extends createZodDto(WorkflowResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class WorkflowShareResponseDto extends createZodDto(WorkflowShareResponseSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class WorkflowLogEntryDto extends createZodDto(WorkflowLogEntrySchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export class WorkflowGetLogsDto extends createZodDto(WorkflowGetLogsSchema) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
export const mapWorkflow = (workflow) => {
    return {
        id: workflow.id,
        enabled: workflow.enabled,
        trigger: workflow.trigger,
        logging: workflow.logging,
        name: workflow.name,
        description: workflow.description,
        createdAt: workflow.createdAt.toISOString(),
        updatedAt: workflow.updatedAt.toISOString(),
        steps: workflow.steps.map((step) => ({
            method: `${step.pluginName}#${step.methodName}`,
            config: step.config,
            enabled: step.enabled,
        })),
    };
};
export const mapWorkflowShare = (workflow) => {
    return {
        trigger: workflow.trigger,
        name: workflow.name,
        description: workflow.description,
        steps: workflow.steps.map((step) => ({
            method: `${step.pluginName}#${step.methodName}`,
            config: step.config,
            enabled: step.enabled && undefined,
        })),
    };
};
//# sourceMappingURL=workflow.dto.js.map
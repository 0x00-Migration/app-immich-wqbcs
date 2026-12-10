import type { WorkflowStepConfig, WorkflowTrigger } from '@immich/plugin-sdk';
import z from 'zod';
declare const WorkflowTriggerResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    trigger: z.ZodEnum<typeof WorkflowTrigger>;
    types: z.ZodArray<z.ZodEnum<typeof import("../enum.js").WorkflowType>>;
}, z.z.core.$strip>, false>;
export declare class WorkflowTriggerResponseDto extends WorkflowTriggerResponseDto_base {
}
declare const WorkflowSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodOptional<z.ZodUUID>;
    trigger: z.ZodOptional<z.ZodEnum<typeof WorkflowTrigger>>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    logging: z.ZodOptional<z.ZodBoolean>;
}, z.z.core.$strip>, false>;
export declare class WorkflowSearchDto extends WorkflowSearchDto_base {
}
declare const WorkflowCreateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    trigger: z.ZodEnum<typeof WorkflowTrigger>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    logging: z.ZodOptional<z.ZodBoolean>;
    steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
        method: z.ZodString;
        config: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        enabled: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>>;
}, z.z.core.$strip>, false>;
export declare class WorkflowCreateDto extends WorkflowCreateDto_base {
}
declare const WorkflowUpdateDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    trigger: z.ZodOptional<z.ZodEnum<typeof WorkflowTrigger>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    logging: z.ZodOptional<z.ZodBoolean>;
    steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
        method: z.ZodString;
        config: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        enabled: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>>;
}, z.z.core.$strip>, false>;
export declare class WorkflowUpdateDto extends WorkflowUpdateDto_base {
}
declare const WorkflowResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    trigger: z.ZodEnum<typeof WorkflowTrigger>;
    name: z.ZodNullable<z.ZodString>;
    description: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    enabled: z.ZodBoolean;
    logging: z.ZodBoolean;
    steps: z.ZodArray<z.ZodObject<{
        method: z.ZodString;
        config: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        enabled: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class WorkflowResponseDto extends WorkflowResponseDto_base {
}
declare const WorkflowShareResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    trigger: z.ZodEnum<typeof WorkflowTrigger>;
    name: z.ZodNullable<z.ZodString>;
    description: z.ZodNullable<z.ZodString>;
    steps: z.ZodArray<z.ZodObject<{
        method: z.ZodString;
        config: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        enabled: z.ZodOptional<z.ZodBoolean>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class WorkflowShareResponseDto extends WorkflowShareResponseDto_base {
}
declare const WorkflowLogEntryDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    at: z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>;
    result: z.ZodEnum<typeof import("../enum.js").WorkflowResult>;
    triggerDataId: z.ZodOptional<z.ZodUUID>;
    lastStep: z.ZodOptional<z.ZodObject<{
        method: z.ZodString;
        index: z.ZodInt;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class WorkflowLogEntryDto extends WorkflowLogEntryDto_base {
}
declare const WorkflowGetLogsDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    result: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").WorkflowResult>>;
    before: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    limit: z.ZodDefault<z.z.ZodCoercedNumber<unknown>>;
}, z.z.core.$strip>, false>;
export declare class WorkflowGetLogsDto extends WorkflowGetLogsDto_base {
}
type Workflow = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    trigger: WorkflowTrigger;
    name: string | null;
    description: string | null;
    enabled: boolean;
    logging: boolean;
};
type WorkflowStep = {
    enabled: boolean;
    methodName: string;
    config: WorkflowStepConfig | null;
    pluginName: string;
};
export declare const mapWorkflow: (workflow: Workflow & {
    steps: WorkflowStep[];
}) => WorkflowResponseDto;
export declare const mapWorkflowShare: (workflow: Workflow & {
    steps: WorkflowStep[];
}) => WorkflowShareResponseDto;
export {};

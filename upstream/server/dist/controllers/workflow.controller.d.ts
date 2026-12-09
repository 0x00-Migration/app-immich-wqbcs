import type { AuthDto } from "../dtos/auth.dto.js";
import { WorkflowCreateDto, WorkflowGetLogsDto, WorkflowLogEntryDto, WorkflowResponseDto, WorkflowSearchDto, WorkflowShareResponseDto, WorkflowTriggerResponseDto, WorkflowUpdateDto } from "../dtos/workflow.dto.js";
import { WorkflowService } from "../services/workflow.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class WorkflowController {
    private service;
    constructor(service: WorkflowService);
    createWorkflow(auth: AuthDto, dto: WorkflowCreateDto): Promise<WorkflowResponseDto>;
    searchWorkflows(auth: AuthDto, dto: WorkflowSearchDto): Promise<WorkflowResponseDto[]>;
    getWorkflowTriggers(): WorkflowTriggerResponseDto[];
    getWorkflow(auth: AuthDto, { id }: UUIDParamDto): Promise<WorkflowResponseDto>;
    getWorkflowForShare(auth: AuthDto, { id }: UUIDParamDto): Promise<WorkflowShareResponseDto>;
    updateWorkflow(auth: AuthDto, { id }: UUIDParamDto, dto: WorkflowUpdateDto): Promise<WorkflowResponseDto>;
    updateWorkflowV3(auth: AuthDto, { id }: UUIDParamDto, dto: WorkflowUpdateDto): Promise<WorkflowResponseDto>;
    deleteWorkflow(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    getWorkflowLogs(auth: AuthDto, { id }: UUIDParamDto, dto: WorkflowGetLogsDto): Promise<WorkflowLogEntryDto[]>;
}

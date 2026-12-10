import { AuthDto } from "../dtos/auth.dto.js";
import { WorkflowCreateDto, WorkflowGetLogsDto, WorkflowLogEntryDto, WorkflowResponseDto, WorkflowSearchDto, WorkflowShareResponseDto, WorkflowTriggerResponseDto, WorkflowUpdateDto } from "../dtos/workflow.dto.js";
import { BaseService } from "./base.service.js";
export declare class WorkflowService extends BaseService {
    getTriggers(): WorkflowTriggerResponseDto[];
    search(auth: AuthDto, dto: WorkflowSearchDto): Promise<WorkflowResponseDto[]>;
    get(auth: AuthDto, id: string): Promise<WorkflowResponseDto>;
    share(auth: AuthDto, id: string): Promise<WorkflowShareResponseDto>;
    create(auth: AuthDto, dto: WorkflowCreateDto): Promise<WorkflowResponseDto>;
    update(auth: AuthDto, id: string, dto: WorkflowUpdateDto): Promise<WorkflowResponseDto>;
    delete(auth: AuthDto, id: string): Promise<void>;
    getLogs(auth: AuthDto, id: string, dto: WorkflowGetLogsDto): Promise<WorkflowLogEntryDto[]>;
    private resolveAndValidateSteps;
    private findOrFail;
}

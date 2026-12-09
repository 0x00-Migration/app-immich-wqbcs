var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import * as openapi_import_1 from "../dtos/workflow.dto.js";
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';
import { Endpoint, HistoryBuilder } from "../decorators.js";
import { WorkflowCreateDto, WorkflowGetLogsDto, WorkflowSearchDto, WorkflowUpdateDto, } from "../dtos/workflow.dto.js";
import { Permission } from "../enum.js";
import { Auth, Authenticated } from "../middleware/auth.guard.js";
import { WorkflowService } from "../services/workflow.service.js";
import { UUIDParamDto } from "../validation.js";
let WorkflowController = class WorkflowController {
    service;
    constructor(service) {
        this.service = service;
    }
    createWorkflow(auth, dto) {
        return this.service.create(auth, dto);
    }
    searchWorkflows(auth, dto) {
        return this.service.search(auth, dto);
    }
    getWorkflowTriggers() {
        return this.service.getTriggers();
    }
    getWorkflow(auth, { id }) {
        return this.service.get(auth, id);
    }
    getWorkflowForShare(auth, { id }) {
        return this.service.share(auth, id);
    }
    updateWorkflow(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    updateWorkflowV3(auth, { id }, dto) {
        return this.service.update(auth, id, dto);
    }
    deleteWorkflow(auth, { id }) {
        return this.service.delete(auth, id);
    }
    getWorkflowLogs(auth, { id }, dto) {
        return this.service.getLogs(auth, id, dto);
    }
};
__decorate([
    Post(),
    Authenticated({ permission: Permission.WorkflowCreate }),
    Endpoint({
        summary: 'Create a workflow',
        description: 'Create a new workflow, the workflow can also be created with empty filters and actions.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 201, type: openapi_import_1.WorkflowResponseDto }),
    __param(0, Auth()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, WorkflowCreateDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "createWorkflow", null);
__decorate([
    Get(),
    Authenticated({ permission: Permission.WorkflowRead }),
    Endpoint({
        summary: 'List all workflows',
        description: 'Retrieve a list of workflows available to the authenticated user.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.WorkflowResponseDto] }),
    __param(0, Auth()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, WorkflowSearchDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "searchWorkflows", null);
__decorate([
    Get('triggers'),
    Authenticated({ permission: false }),
    Endpoint({
        summary: 'List all workflow triggers',
        description: 'Retrieve a list of all available workflow triggers.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.WorkflowTriggerResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Array)
], WorkflowController.prototype, "getWorkflowTriggers", null);
__decorate([
    Get(':id'),
    Authenticated({ permission: Permission.WorkflowRead }),
    Endpoint({
        summary: 'Retrieve a workflow',
        description: 'Retrieve information about a specific workflow by its ID.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.WorkflowResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "getWorkflow", null);
__decorate([
    Get(':id/share'),
    Authenticated({ permission: Permission.WorkflowRead }),
    Endpoint({
        summary: 'Retrieve a workflow',
        description: 'Retrieve a workflow details without ids, default values, etc.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.WorkflowShareResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "getWorkflowForShare", null);
__decorate([
    Put(':id'),
    Authenticated({ permission: Permission.WorkflowUpdate }),
    Endpoint({
        summary: 'Update a workflow',
        description: 'Update the information of a specific workflow by its ID. This endpoint can be used to update the workflow name, description, trigger type, filters and actions order, etc.',
        history: new HistoryBuilder().added('v3.0.0').v3PatchMigration(),
    }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.WorkflowResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        WorkflowUpdateDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "updateWorkflow", null);
__decorate([
    Patch(':id'),
    ApiExcludeEndpoint(),
    Authenticated({ permission: Permission.WorkflowUpdate }),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.WorkflowResponseDto }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        WorkflowUpdateDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "updateWorkflowV3", null);
__decorate([
    Delete(':id'),
    Authenticated({ permission: Permission.WorkflowDelete }),
    HttpCode(HttpStatus.NO_CONTENT),
    Endpoint({
        summary: 'Delete a workflow',
        description: 'Delete a workflow by its ID.',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: HttpStatus.NO_CONTENT }),
    __param(0, Auth()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "deleteWorkflow", null);
__decorate([
    Get(':id/logs'),
    Authenticated({ permission: Permission.WorkflowLogs }),
    Endpoint({
        summary: 'Retrieve workflow logs',
        description: 'Retrieve logs of a workflows runs by ID',
        history: HistoryBuilder.v3(),
    }),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.WorkflowLogEntryDto] }),
    __param(0, Auth()),
    __param(1, Param()),
    __param(2, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UUIDParamDto,
        WorkflowGetLogsDto]),
    __metadata("design:returntype", Promise)
], WorkflowController.prototype, "getWorkflowLogs", null);
WorkflowController = __decorate([
    ApiTags('Workflows'),
    Controller('workflows'),
    __metadata("design:paramtypes", [WorkflowService])
], WorkflowController);
export { WorkflowController };
//# sourceMappingURL=workflow.controller.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapWorkflow, mapWorkflowShare, } from "../dtos/workflow.dto.js";
import { Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { findOrFail } from "../utils/misc.js";
import { getWorkflowTriggers, isMethodCompatible, resolveMethod } from "../utils/workflow.js";
let WorkflowService = class WorkflowService extends BaseService {
    getTriggers() {
        return getWorkflowTriggers();
    }
    async search(auth, dto) {
        const workflows = await this.workflowRepository.search({ ...dto, userId: auth.user.id });
        return workflows.map((workflow) => mapWorkflow(workflow));
    }
    async get(auth, id) {
        await this.requireAccess({ auth, permission: Permission.WorkflowRead, ids: [id] });
        const workflow = await this.findOrFail(id);
        return mapWorkflow(workflow);
    }
    async share(auth, id) {
        await this.requireAccess({ auth, permission: Permission.WorkflowRead, ids: [id] });
        const workflow = await this.findOrFail(id);
        return mapWorkflowShare(workflow);
    }
    async create(auth, dto) {
        const { steps: stepsDto, ...workflowDto } = dto;
        const steps = await this.resolveAndValidateSteps(stepsDto ?? [], workflowDto.trigger);
        const workflow = await this.workflowRepository.create({
            ...workflowDto,
            ownerId: auth.user.id,
        }, steps.map((step) => ({
            enabled: step.enabled ?? true,
            config: step.config,
            pluginMethodId: step.pluginMethod.id,
        })));
        return mapWorkflow({ ...workflow, steps: [] });
    }
    async update(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.WorkflowUpdate, ids: [id] });
        const { steps: stepsDto, ...workflowDto } = dto;
        const current = await this.findOrFail(id);
        const steps = stepsDto ? await this.resolveAndValidateSteps(stepsDto, dto.trigger ?? current.trigger) : undefined;
        const workflow = await this.workflowRepository.update(id, workflowDto, steps?.map((step) => ({
            enabled: step.enabled ?? true,
            config: step.config,
            pluginMethodId: step.pluginMethod.id,
        })));
        return mapWorkflow(workflow);
    }
    async delete(auth, id) {
        await this.requireAccess({ auth, permission: Permission.WorkflowDelete, ids: [id] });
        await this.workflowRepository.delete(id);
    }
    async getLogs(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.WorkflowLogs, ids: [id] });
        const logs = await this.workflowRepository.getLogs(id, dto);
        return logs.map((entry) => ({
            id: entry.id,
            at: entry.createdAt,
            result: entry.result,
            triggerDataId: entry.triggerDataId ?? undefined,
            lastStep: entry.step
                ? {
                    index: entry.step.order,
                    method: `${entry.step.pluginId}#${entry.step.methodName}`,
                }
                : undefined,
        }));
    }
    async resolveAndValidateSteps(steps, trigger) {
        const methods = await this.pluginRepository.getForValidation();
        const results = [];
        for (const step of steps) {
            const pluginMethod = resolveMethod(methods, step.method);
            if (!pluginMethod) {
                throw new BadRequestException(`Unknown method ${step.method}`);
            }
            if (!isMethodCompatible(pluginMethod, trigger)) {
                throw new BadRequestException(`Method "${step.method}" is incompatible with workflow trigger: "${trigger}"`);
            }
            results.push({ ...step, pluginMethod });
        }
        return results;
    }
    findOrFail(id) {
        return findOrFail(() => this.workflowRepository.get(id), 'Workflow');
    }
};
WorkflowService = __decorate([
    Injectable()
], WorkflowService);
export { WorkflowService };
//# sourceMappingURL=workflow.service.js.map
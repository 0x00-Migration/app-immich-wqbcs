var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapClusterGroupRequest, } from "../dtos/cluster-group.dto.js";
import { mapUser } from "../dtos/user.dto.js";
import { JobName, Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { findOrFail } from "../utils/misc.js";
let ClusterGroupService = class ClusterGroupService extends BaseService {
    async getRequests(auth) {
        const requests = await this.clusterGroupRepository.searchRequests({ userId: auth.user.id });
        return requests.map((request) => mapClusterGroupRequest(request));
    }
    async getRequestsForGroup(auth, clusterGroupId) {
        await this.requireAccess({ auth, permission: Permission.ClusterGroupRead, ids: [clusterGroupId] });
        const requests = await this.clusterGroupRepository.searchRequests({ clusterGroupId });
        return requests.map((request) => mapClusterGroupRequest(request));
    }
    async getUsers(auth, clusterGroupId) {
        await this.requireAccess({ auth, permission: Permission.ClusterGroupRead, ids: [clusterGroupId] });
        const users = await this.clusterGroupRepository.getUsers({ clusterGroupId, userId: auth.user.id });
        return users.map((user) => mapUser(user));
    }
    async createRequest(auth, clusterGroupId, { userId }) {
        await this.requireAccess({ auth, permission: Permission.ClusterGroupRequestCreate, ids: [clusterGroupId] });
        if (userId === auth.user.id) {
            throw new BadRequestException('Cannot request to join your own cluster group');
        }
        await findOrFail(() => this.userRepository.get(userId, {}), 'User');
        const request = await findOrFail(() => this.clusterGroupRepository.createRequest({ clusterGroupId, userId }), 'Request');
        if (request.isInserted) {
            await this.eventRepository.emit('ClusterGroupRequest', { clusterGroupId, userId, senderName: auth.user.name });
        }
        return { duplicate: !request.isInserted, value: mapClusterGroupRequest(request) };
    }
    async acceptRequest(auth, id) {
        await this.requireAccess({ auth, permission: Permission.ClusterGroupRequestRead, ids: [id] });
        const request = await findOrFail(() => this.clusterGroupRepository.getRequest(id), 'Request');
        await this.personRepository.reassignCluster({ userId: auth.user.id, newClusterId: request.clusterGroupId });
        await this.userRepository.update(auth.user.id, { clusterGroupId: request.clusterGroupId });
        await this.clusterGroupRepository.deleteRequest(request.id);
    }
    async deleteRequest(auth, id) {
        await this.requireAccess({ auth, permission: Permission.ClusterGroupRequestDelete, ids: [id] });
        await this.clusterGroupRepository.deleteRequest(id);
    }
    async regeneratePeople(auth, id) {
        await this.requireAccess({ auth, permission: Permission.ClusterGroupAdmin, ids: [id] });
        await this.jobRepository.queue({
            name: JobName.FacialRecognitionQueueAll,
            data: { clusterGroupId: id, force: true },
        });
    }
    async leave(auth, clusterGroupId) {
        await this.requireAccess({ auth, permission: Permission.ClusterGroupLeave, ids: [clusterGroupId] });
        const hasOtherMembers = await this.clusterGroupRepository.hasOtherMembers({
            clusterGroupId,
            userId: auth.user.id,
        });
        if (!hasOtherMembers) {
            throw new BadRequestException('Cannot leave a cluster group without any other members');
        }
        const clusterGroup = await this.clusterGroupRepository.create();
        await this.personRepository.reassignCluster({ userId: auth.user.id, newClusterId: clusterGroup.id });
        await this.userRepository.update(auth.user.id, { clusterGroupId: clusterGroup.id });
    }
};
ClusterGroupService = __decorate([
    Injectable()
], ClusterGroupService);
export { ClusterGroupService };
//# sourceMappingURL=cluster-group.service.js.map
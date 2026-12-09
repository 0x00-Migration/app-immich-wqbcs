var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapStack } from "../dtos/stack.dto.js";
import { Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { findOrFail } from "../utils/misc.js";
let StackService = class StackService extends BaseService {
    async search(auth, dto) {
        const stacks = await this.stackRepository.search({
            ownerId: auth.user.id,
            primaryAssetId: dto.primaryAssetId,
        });
        return stacks.map((stack) => mapStack(stack, { auth }));
    }
    async create(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetUpdate, ids: dto.assetIds });
        const stack = await this.stackRepository.create({ ownerId: auth.user.id }, dto.assetIds);
        await this.eventRepository.emit('StackCreate', { stackId: stack.id, userId: auth.user.id });
        return mapStack(stack, { auth });
    }
    async get(auth, id) {
        await this.requireAccess({ auth, permission: Permission.StackRead, ids: [id] });
        const stack = await this.findOrFail(id);
        return mapStack(stack, { auth });
    }
    async update(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.StackUpdate, ids: [id] });
        const stack = await this.findOrFail(id);
        if (dto.primaryAssetId && stack.assets.every(({ id }) => id !== dto.primaryAssetId)) {
            throw new BadRequestException('Primary asset must be in the stack');
        }
        const updatedStack = await this.stackRepository.update(id, { id, primaryAssetId: dto.primaryAssetId });
        await this.eventRepository.emit('StackUpdate', { stackId: id, userId: auth.user.id });
        return mapStack(updatedStack, { auth });
    }
    async delete(auth, id) {
        await this.requireAccess({ auth, permission: Permission.StackDelete, ids: [id] });
        await this.stackRepository.delete(id);
        await this.eventRepository.emit('StackDelete', { stackId: id, userId: auth.user.id });
    }
    async deleteAll(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.StackDelete, ids: dto.ids });
        await this.stackRepository.deleteAll(dto.ids);
        await this.eventRepository.emit('StackDeleteAll', { stackIds: dto.ids, userId: auth.user.id });
    }
    async removeAsset(auth, dto) {
        const { id: stackId, assetId } = dto;
        await this.requireAccess({ auth, permission: Permission.StackUpdate, ids: [stackId] });
        const stack = await this.stackRepository.getForAssetRemoval(assetId);
        if (!stack?.id || stack.id !== stackId) {
            throw new BadRequestException('Asset not in stack');
        }
        if (stack.primaryAssetId === assetId) {
            throw new BadRequestException("Cannot remove stack's primary asset");
        }
        await this.assetRepository.update({ id: assetId, stackId: null });
        await this.eventRepository.emit('StackUpdate', { stackId, userId: auth.user.id });
    }
    findOrFail(id) {
        return findOrFail(() => this.stackRepository.getById(id), 'Asset stack');
    }
};
StackService = __decorate([
    Injectable()
], StackService);
export { StackService };
//# sourceMappingURL=stack.service.js.map
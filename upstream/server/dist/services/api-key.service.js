var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { BaseService } from "./base.service.js";
import { isGranted } from "../utils/access.js";
import { findOrFail } from "../utils/misc.js";
let ApiKeyService = class ApiKeyService extends BaseService {
    async create(auth, dto) {
        const token = this.cryptoRepository.randomBytesAsText(32);
        const hashed = this.cryptoRepository.hashSha256(token);
        if (auth.apiKey && !isGranted({ requested: dto.permissions, current: auth.apiKey.permissions })) {
            throw new BadRequestException('Cannot grant permissions you do not have');
        }
        const entity = await this.apiKeyRepository.create({
            key: hashed,
            name: dto.name || 'API Key',
            userId: auth.user.id,
            permissions: dto.permissions,
        });
        const apiKey = this.map(entity);
        return { ...apiKey, secret: token, apiKey };
    }
    async update(auth, id, dto) {
        const exists = await this.apiKeyRepository.getById(auth.user.id, id);
        if (!exists) {
            throw new BadRequestException('API Key not found');
        }
        if (auth.apiKey &&
            dto.permissions &&
            !isGranted({ requested: dto.permissions, current: auth.apiKey.permissions })) {
            throw new BadRequestException('Cannot grant permissions you do not have');
        }
        const key = await this.apiKeyRepository.update(auth.user.id, id, { name: dto.name, permissions: dto.permissions });
        return this.map(key);
    }
    async rotate(auth, id) {
        const existing = await findOrFail(() => this.apiKeyRepository.getById(auth.user.id, id), 'API Key not found');
        if (auth.apiKey &&
            !isGranted({ requested: existing.permissions, current: auth.apiKey.permissions })) {
            throw new BadRequestException('Cannot rotate an API Key with permissions you do not have');
        }
        const token = this.cryptoRepository.randomBytesAsText(32);
        const hashed = this.cryptoRepository.hashSha256(token);
        const newKey = await this.apiKeyRepository.update(auth.user.id, id, { key: hashed });
        const apiKey = this.map(newKey);
        return { ...apiKey, secret: token, apiKey };
    }
    async delete(auth, id) {
        const exists = await this.apiKeyRepository.getById(auth.user.id, id);
        if (!exists) {
            throw new BadRequestException('API Key not found');
        }
        await this.apiKeyRepository.delete(auth.user.id, id);
    }
    async getMine(auth) {
        if (!auth.apiKey) {
            throw new ForbiddenException('Not authenticated with an API Key');
        }
        const key = await this.apiKeyRepository.getById(auth.user.id, auth.apiKey.id);
        if (!key) {
            throw new BadRequestException('API Key not found');
        }
        return this.map(key);
    }
    async getById(auth, id) {
        const key = await this.apiKeyRepository.getById(auth.user.id, id);
        if (!key) {
            throw new BadRequestException('API Key not found');
        }
        return this.map(key);
    }
    async getAll(auth) {
        const keys = await this.apiKeyRepository.getByUserId(auth.user.id);
        return keys.map((key) => this.map(key));
    }
    map(entity) {
        return {
            id: entity.id,
            name: entity.name,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            permissions: entity.permissions,
        };
    }
};
ApiKeyService = __decorate([
    Injectable()
], ApiKeyService);
export { ApiKeyService };
//# sourceMappingURL=api-key.service.js.map
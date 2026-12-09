var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapUser } from "../dtos/user.dto.js";
import { Permission, SharingDirection } from "../enum.js";
import { BaseService } from "./base.service.js";
let PartnerService = class PartnerService extends BaseService {
    async create(auth, { sharedWithId }) {
        const partnerId = { sharedById: auth.user.id, sharedWithId };
        const exists = await this.partnerRepository.get(partnerId);
        if (exists) {
            throw new BadRequestException(`Partner already exists`);
        }
        const user = await this.userRepository.get(sharedWithId, {});
        if (!user) {
            this.logger.debug('Partner creation failed: user not found');
            throw new BadRequestException('Invalid user');
        }
        const partner = await this.partnerRepository.create(partnerId);
        return this.mapPartner(partner, SharingDirection.SharedBy);
    }
    async remove(auth, sharedWithId) {
        const partnerId = { sharedById: auth.user.id, sharedWithId };
        const partner = await this.partnerRepository.get(partnerId);
        if (!partner) {
            throw new BadRequestException('Partner not found');
        }
        await this.partnerRepository.remove(partnerId);
    }
    async search(auth, { direction }) {
        const partners = await this.partnerRepository.getAll(auth.user.id);
        const key = direction === SharingDirection.SharedBy ? 'sharedById' : 'sharedWithId';
        return partners
            .filter((partner) => !!(partner.sharedBy && partner.sharedWith))
            .filter((partner) => partner[key] === auth.user.id)
            .map((partner) => this.mapPartner(partner, direction));
    }
    async update(auth, sharedById, dto) {
        await this.requireAccess({ auth, permission: Permission.PartnerUpdate, ids: [sharedById] });
        const partnerId = { sharedById, sharedWithId: auth.user.id };
        const entity = await this.partnerRepository.update(partnerId, { inTimeline: dto.inTimeline });
        return this.mapPartner(entity, SharingDirection.SharedWith);
    }
    mapPartner(partner, direction) {
        const sharedUser = direction === SharingDirection.SharedBy ? partner.sharedWith : partner.sharedBy;
        const user = mapUser(sharedUser);
        return { ...user, inTimeline: partner.inTimeline };
    }
};
PartnerService = __decorate([
    Injectable()
], PartnerService);
export { PartnerService };
//# sourceMappingURL=partner.service.js.map
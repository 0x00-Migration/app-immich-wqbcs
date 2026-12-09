var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { BaseService } from "./base.service.js";
import { getMyPartnerIds } from "../utils/asset.util.js";
let MapService = class MapService extends BaseService {
    async getMapMarkers(auth, options) {
        const userIds = [auth.user.id];
        if (options.withPartners) {
            const partnerIds = await getMyPartnerIds({ userId: auth.user.id, repository: this.partnerRepository });
            userIds.push(...partnerIds);
        }
        const albumIds = options.withSharedAlbums ? await this.albumRepository.getAllIds(auth.user.id) : [];
        return this.mapRepository.getMapMarkers(auth.user.id, userIds, albumIds, options);
    }
    async reverseGeocode(dto) {
        const { lat: latitude, lon: longitude } = dto;
        const result = await this.mapRepository.reverseGeocode({ latitude, longitude });
        return result ? [result] : [];
    }
};
MapService = __decorate([
    Injectable()
], MapService);
export { MapService };
//# sourceMappingURL=map.service.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { mapAsset } from "../dtos/asset-response.dto.js";
import { BaseService } from "./base.service.js";
let ViewService = class ViewService extends BaseService {
    getUniqueOriginalPaths(auth) {
        return this.viewRepository.getUniqueOriginalPaths(auth.user.id);
    }
    async getAssetsByOriginalPath(auth, path) {
        const assets = await this.viewRepository.getAssetsByOriginalPath(auth.user.id, path);
        return assets.map((asset) => mapAsset(asset, { auth }));
    }
};
ViewService = __decorate([
    Injectable()
], ViewService);
export { ViewService };
//# sourceMappingURL=view.service.js.map
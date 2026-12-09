var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { of } from 'rxjs';
import { AssetMediaStatus } from "../dtos/asset-media-response.dto.js";
import { ImmichHeader } from "../enum.js";
import { AssetMediaService } from "../services/asset-media.service.js";
import { fromMaybeArray } from "../utils/request.js";
let AssetUploadInterceptor = class AssetUploadInterceptor {
    service;
    constructor(service) {
        this.service = service;
    }
    async intercept(context, next) {
        const req = context.switchToHttp().getRequest();
        const res = context.switchToHttp().getResponse();
        const checksum = fromMaybeArray(req.headers[ImmichHeader.Checksum]);
        const response = await this.service.getUploadAssetIdByChecksum(req.user, checksum);
        if (response) {
            res.status(200);
            return of({ status: AssetMediaStatus.DUPLICATE, id: response.id });
        }
        return next.handle();
    }
};
AssetUploadInterceptor = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AssetMediaService])
], AssetUploadInterceptor);
export { AssetUploadInterceptor };
//# sourceMappingURL=asset-upload.interceptor.js.map
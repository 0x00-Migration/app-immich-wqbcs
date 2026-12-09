var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapAssetFile } from "../dtos/asset-file.dto.js";
import { AssetFileType, CacheControl, JobName, Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { ImmichFileResponse, getFileNameWithoutExtension, getFilenameExtension } from "../utils/file.js";
import { mimeTypes } from "../utils/mime-types.js";
import { findOrFail } from "../utils/misc.js";
let AssetFileService = class AssetFileService extends BaseService {
    async search(auth, dto) {
        await this.requireAccess({ auth, permission: Permission.AssetRead, ids: [dto.assetId] });
        const files = await this.assetFileRepository.search(dto);
        return files.map((file) => mapAssetFile(file));
    }
    async get(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetFileRead, ids: [id] });
        const file = await findOrFail(() => this.assetFileRepository.get(id), 'Asset file');
        return mapAssetFile(file);
    }
    async download(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetFileDownload, ids: [id] });
        const file = await findOrFail(() => this.assetFileRepository.get(id), 'Asset file');
        return new ImmichFileResponse({
            path: file.path,
            fileName: getFileNameWithoutExtension(file.path) + getFilenameExtension(file.path),
            contentType: mimeTypes.lookup(file.path),
            cacheControl: CacheControl.PrivateWithCache,
        });
    }
    async delete(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AssetFileDelete, ids: [id] });
        const file = await findOrFail(() => this.assetFileRepository.get(id), 'Asset file');
        if (file.type === AssetFileType.Sidecar) {
            throw new BadRequestException('Sidecar files cannot be deleted');
        }
        await this.assetFileRepository.delete(id);
        await this.jobRepository.queue({ name: JobName.FileDelete, data: { files: [file.path] } });
    }
};
AssetFileService = __decorate([
    Injectable()
], AssetFileService);
export { AssetFileService };
//# sourceMappingURL=asset-file.service.js.map
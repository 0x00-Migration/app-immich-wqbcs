var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var FileUploadInterceptor_1;
import { BadRequestException, Injectable } from '@nestjs/common';
import { PATH_METADATA } from '@nestjs/common/constants';
import { Reflector } from '@nestjs/core';
import { transformException } from '@nestjs/platform-express/multer/multer/multer.utils';
import multer from 'multer';
import { createHash, randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { pipeline } from 'node:stream';
import { UploadFieldName } from "../dtos/asset-media.dto.js";
import { RouteKey } from "../enum.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { StorageRepository } from "../repositories/storage.repository.js";
import { AssetMediaService } from "../services/asset-media.service.js";
import { asUploadRequest, mapToUploadFile } from "../utils/asset.util.js";
export function getFile(files, property) {
    const file = files[property]?.[0];
    return file ? mapToUploadFile(file) : file;
}
export function getFiles(files) {
    return {
        file: getFile(files, 'assetData'),
        sidecarFile: getFile(files, 'sidecarData'),
    };
}
let FileUploadInterceptor = FileUploadInterceptor_1 = class FileUploadInterceptor {
    reflect;
    assetService;
    storageRepository;
    logger;
    handlers;
    constructor(reflect, assetService, storageRepository, logger) {
        this.reflect = reflect;
        this.assetService = assetService;
        this.storageRepository = storageRepository;
        this.logger = logger;
        this.logger.setContext(FileUploadInterceptor_1.name);
        const instance = multer({
            fileFilter: this.fileFilter.bind(this),
            storage: {
                _handleFile: this.handleFile.bind(this),
                _removeFile: this.removeFile.bind(this),
            },
        });
        this.handlers = {
            userProfile: instance.single(UploadFieldName.PROFILE_DATA),
            assetUpload: instance.fields([
                { name: UploadFieldName.ASSET_DATA, maxCount: 1 },
                { name: UploadFieldName.SIDECAR_DATA, maxCount: 1 },
            ]),
        };
    }
    async intercept(context, next) {
        const context_ = context.switchToHttp();
        const route = this.reflect.get(PATH_METADATA, context.getClass());
        const handler = this.getHandler(route);
        if (handler) {
            await new Promise((resolve, reject) => {
                const next = (error) => (error ? reject(transformException(error)) : resolve());
                const maybePromise = handler(context_.getRequest(), context_.getResponse(), next);
                Promise.resolve(maybePromise).catch((error) => reject(error));
            });
        }
        else {
            this.logger.warn(`Skipping invalid file upload route: ${route}`);
        }
        return next.handle();
    }
    fileFilter(request, file, callback) {
        try {
            callback(null, this.assetService.canUploadFile(asUploadRequest(request, file)));
        }
        catch (error) {
            callback(error);
        }
    }
    handleFile(request, file, callback) {
        request.on('error', (error) => {
            if ('code' in error && error.code === 'ECONNRESET') {
                this.logger.debug('Upload was cancelled');
            }
            else {
                this.logger.error(`Upload failed with: ${error}`);
            }
            this.assetService.onUploadError(request, file).catch(this.logger.error);
        });
        try {
            file.uuid = randomUUID();
            const uploadRequest = asUploadRequest(request, file);
            const path = join(this.assetService.getUploadFolder(uploadRequest), this.assetService.getUploadFilename(uploadRequest));
            const writeStream = this.storageRepository.createWriteStream(path);
            const hash = file.fieldname === UploadFieldName.ASSET_DATA ? createHash('sha1') : null;
            let size = 0;
            file.stream.on('data', (chunk) => {
                hash?.update(chunk);
                size += chunk.length;
            });
            pipeline(file.stream, writeStream, (error) => {
                if (error) {
                    hash?.destroy();
                    return callback(error);
                }
                if (size === 0) {
                    return callback(new BadRequestException('File is empty'));
                }
                callback(null, {
                    path,
                    size,
                    checksum: hash?.digest(),
                });
            });
        }
        catch (error) {
            callback(error);
        }
    }
    removeFile(_request, file, callback) {
        this.storageRepository
            .unlink(file.path)
            .then(() => callback(null))
            .catch(callback);
    }
    getHandler(route) {
        switch (route) {
            case RouteKey.Asset: {
                return this.handlers.assetUpload;
            }
            case RouteKey.User: {
                return this.handlers.userProfile;
            }
            default: {
                return null;
            }
        }
    }
};
FileUploadInterceptor = FileUploadInterceptor_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Reflector,
        AssetMediaService,
        StorageRepository,
        LoggingRepository])
], FileUploadInterceptor);
export { FileUploadInterceptor };
//# sourceMappingURL=file-upload.interceptor.js.map
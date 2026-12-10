var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MetadataRepository_1;
import { Injectable } from '@nestjs/common';
import { DefaultReadTaskOptions, ExifTool } from 'exiftool-vendored';
import geotz from 'geo-tz';
import { LoggingRepository } from "./logging.repository.js";
import { mimeTypes } from "../utils/mime-types.js";
let MetadataRepository = MetadataRepository_1 = class MetadataRepository {
    logger;
    exiftool = new ExifTool({
        defaultVideosToUTC: true,
        backfillTimezones: true,
        inferTimezoneFromDatestamps: true,
        inferTimezoneFromTimeStamp: true,
        useMWG: true,
        numericTags: [...DefaultReadTaskOptions.numericTags, 'FocalLength', 'FileSize', 'Rotation'],
        geoTz: (lat, lon) => geotz.find(lat, lon)[0],
        geolocation: true,
        readArgs: [
            '-api',
            'largefilesupport=1',
            '--ICC_Profile:DeviceManufacturer',
            '--ICC_Profile:DeviceModelName',
            '--IFD1:Orientation',
            '--MWG:Orientation',
            '--IFD1:ImageWidth',
            '--IFD1:ImageHeight',
            '--Samsung:Rotation',
        ],
        writeArgs: ['-api', 'largefilesupport=1', '-overwrite_original'],
        taskTimeoutMillis: 2 * 60 * 1000,
    });
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(MetadataRepository_1.name);
    }
    setMaxConcurrency(concurrency) {
        this.exiftool.batchCluster.setMaxProcs(concurrency);
    }
    async teardown() {
        await this.exiftool.end();
    }
    readTags(path) {
        const options = mimeTypes.isVideo(path) ? { readArgs: ['-ee'] } : undefined;
        return this.exiftool.read(path, options).catch((error) => {
            this.logger.warn(`Error reading exif data (${path}): ${error}\n${error?.stack}`);
            return {};
        });
    }
    extractBinaryTag(path, tagName) {
        return this.exiftool.extractBinaryTagToBuffer(tagName, path);
    }
    async writeTags(path, tags) {
        const tagsToWrite = Object.fromEntries(Object.entries(tags).map(([key, value]) => [`${key}^`, value]));
        try {
            await this.exiftool.write(path, tagsToWrite);
        }
        catch (error) {
            this.logger.warn(`Error writing exif data (${path}): ${error}`);
        }
    }
};
MetadataRepository = MetadataRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository])
], MetadataRepository);
export { MetadataRepository };
//# sourceMappingURL=metadata.repository.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ServerInfoRepository_1;
import { Injectable } from '@nestjs/common';
import { exiftool } from 'exiftool-vendored';
import { exec as execCallback } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { ReleaseChannel } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
const exec = promisify(execCallback);
const maybeFirstLine = async (command) => {
    try {
        const { stdout } = await exec(command);
        return stdout.trim().split('\n', 1)[0] || '';
    }
    catch {
        return '';
    }
};
const getLockfileVersion = (name, lockfile) => {
    if (!lockfile) {
        return;
    }
    const items = [...(lockfile.sources || []), ...(lockfile?.packages || [])];
    const item = items.find((item) => item.name === name);
    return item?.version;
};
let ServerInfoRepository = ServerInfoRepository_1 = class ServerInfoRepository {
    configRepository;
    logger;
    constructor(configRepository, logger) {
        this.configRepository = configRepository;
        this.logger = logger;
        this.logger.setContext(ServerInfoRepository_1.name);
    }
    async getLatestRelease(channel) {
        try {
            const { versionCheck } = this.configRepository.getEnv();
            const url = new URL(versionCheck.url);
            switch (channel) {
                case ReleaseChannel.Stable: {
                    url.searchParams.append('channel', 'stable');
                    break;
                }
                case ReleaseChannel.ReleaseCandidate: {
                    url.searchParams.append('channel', 'rc');
                    break;
                }
            }
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Version check request failed with status ${response.status}: ${await response.text()}`);
            }
            return response.json();
        }
        catch (error) {
            throw new Error('Failed to fetch latest release', { cause: error });
        }
    }
    buildVersions;
    async retrieveVersionFallback(command, commandTransform, version) {
        if (!version) {
            const output = await maybeFirstLine(command);
            version = commandTransform ? commandTransform(output) : output;
        }
        return version;
    }
    async getBuildVersions() {
        if (!this.buildVersions) {
            const { nodeVersion, resourcePaths } = this.configRepository.getEnv();
            const lockfile = await readFile(resourcePaths.lockFile)
                .then((buffer) => JSON.parse(buffer.toString()))
                .catch(() => this.logger.warn(`Failed to read ${resourcePaths.lockFile}`));
            const [nodejsVersion, ffmpegVersion, magickVersion, exiftoolVersion] = await Promise.all([
                this.retrieveVersionFallback('node --version', undefined, nodeVersion),
                this.retrieveVersionFallback('ffmpeg -version', (output) => output.replaceAll('ffmpeg version ', ''), getLockfileVersion('ffmpeg', lockfile)),
                this.retrieveVersionFallback('magick --version', (output) => output.replaceAll('Version: ImageMagick ', ''), getLockfileVersion('imagemagick', lockfile)),
                exiftool.version(),
            ]);
            const libvipsVersion = getLockfileVersion('libvips', lockfile) || sharp.versions.vips;
            this.buildVersions = {
                nodejs: nodejsVersion,
                exiftool: exiftoolVersion,
                ffmpeg: ffmpegVersion,
                libvips: libvipsVersion,
                imagemagick: magickVersion,
            };
        }
        return this.buildVersions;
    }
};
ServerInfoRepository = ServerInfoRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigRepository,
        LoggingRepository])
], ServerInfoRepository);
export { ServerInfoRepository };
//# sourceMappingURL=server-info.repository.js.map
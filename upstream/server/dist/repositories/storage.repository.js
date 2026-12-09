var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var StorageRepository_1;
import { Injectable } from '@nestjs/common';
import { ZipArchive } from 'archiver';
import { watch as chokidarWatch } from 'chokidar';
import fastGlob from 'fast-glob';
import { constants, createReadStream, createWriteStream, existsSync, mkdirSync, watch, } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createGunzip, createGzip } from 'node:zlib';
import picomatch from 'picomatch';
import { LoggingRepository } from "./logging.repository.js";
import { mimeTypes } from "../utils/mime-types.js";
let StorageRepository = StorageRepository_1 = class StorageRepository {
    logger;
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(StorageRepository_1.name);
    }
    realpath(filepath) {
        return fs.realpath(filepath);
    }
    readdir(folder) {
        return fs.readdir(folder);
    }
    readdirWithTypes(folder) {
        return fs.readdir(folder, { withFileTypes: true });
    }
    copyFile(source, target) {
        return fs.copyFile(source, target);
    }
    stat(filepath) {
        return fs.stat(filepath);
    }
    createFile(filepath, buffer) {
        return fs.writeFile(filepath, buffer, { flag: 'wx' });
    }
    createWriteStream(filepath) {
        return createWriteStream(filepath, { flags: 'w', flush: true });
    }
    createOrOverwriteFile(filepath, buffer) {
        return fs.writeFile(filepath, buffer, { flag: 'w' });
    }
    overwriteFile(filepath, buffer) {
        return fs.writeFile(filepath, buffer, { flag: 'r+' });
    }
    rename(source, target) {
        return fs.rename(source, target);
    }
    utimes(filepath, atime, mtime) {
        return fs.utimes(filepath, atime, mtime);
    }
    createZipStream() {
        const archive = new ZipArchive({ store: true });
        const addFile = (input, filename) => {
            archive.file(input, { name: filename, mode: 0o644 });
        };
        const finalize = () => archive.finalize();
        return { stream: archive, addFile, finalize };
    }
    createGzip() {
        return createGzip();
    }
    createGunzip() {
        return createGunzip();
    }
    createPlainReadStream(filepath) {
        return createReadStream(filepath);
    }
    async createReadStream(filepath, mimeType) {
        const { size } = await fs.stat(filepath);
        await fs.access(filepath, constants.R_OK);
        return {
            stream: createReadStream(filepath),
            length: size,
            type: mimeType || undefined,
        };
    }
    async readFile(filepath, options) {
        if (options) {
            const file = await fs.open(filepath);
            try {
                const { buffer } = await file.read(options);
                return buffer;
            }
            finally {
                await file.close();
            }
        }
        return fs.readFile(filepath);
    }
    async readJsonFile(filepath) {
        const file = await fs.readFile(filepath, 'utf8');
        return JSON.parse(file);
    }
    async checkFileExists(filepath, mode = constants.F_OK) {
        try {
            await fs.access(filepath, mode);
            return true;
        }
        catch {
            return false;
        }
    }
    async unlink(file) {
        try {
            await fs.unlink(file);
        }
        catch (error) {
            if (error?.code === 'ENOENT') {
                this.logger.warn(`File ${file} does not exist.`);
            }
            else {
                throw error;
            }
        }
    }
    async unlinkDir(folder, options) {
        await fs.rm(folder, { ...options, maxRetries: 5, retryDelay: 100 });
    }
    async removeEmptyDirs(directory, self = false) {
        const stats = await fs.lstat(directory);
        if (!stats.isDirectory()) {
            return;
        }
        const files = await fs.readdir(directory);
        await Promise.all(files.map((file) => this.removeEmptyDirs(path.join(directory, file), true)));
        if (!self) {
            return;
        }
        const updated = await fs.readdir(directory);
        if (updated.length === 0) {
            try {
                await fs.rmdir(directory);
            }
            catch (error) {
                if (error.code !== 'ENOTEMPTY') {
                    this.logger.warn(`Attempted to remove directory, but failed: ${error}`);
                }
            }
        }
    }
    mkdirSync(filepath) {
        if (!existsSync(filepath)) {
            mkdirSync(filepath, { recursive: true });
        }
    }
    existsSync(filepath) {
        return existsSync(filepath);
    }
    async checkDiskUsage(folder) {
        const stats = await fs.statfs(folder);
        return {
            available: stats.bavail * stats.frsize,
            free: stats.bfree * stats.frsize,
            total: stats.blocks * stats.frsize,
        };
    }
    crawl(crawlOptions) {
        const { pathsToCrawl, exclusionPatterns, includeHidden } = crawlOptions;
        if (pathsToCrawl.length === 0) {
            return Promise.resolve([]);
        }
        const globbedPaths = pathsToCrawl.map((path) => this.asGlob(path));
        return fastGlob.glob(globbedPaths, {
            absolute: true,
            caseSensitiveMatch: false,
            onlyFiles: true,
            followSymbolicLinks: false,
            dot: includeHidden,
            ignore: exclusionPatterns,
        });
    }
    async *walk(walkOptions) {
        const { pathsToCrawl, exclusionPatterns, includeHidden } = walkOptions;
        if (pathsToCrawl.length === 0) {
            async function* emptyGenerator() { }
            return emptyGenerator();
        }
        const globbedPaths = pathsToCrawl.map((path) => this.asGlob(path));
        const stream = fastGlob.globStream(globbedPaths, {
            absolute: true,
            caseSensitiveMatch: false,
            onlyFiles: true,
            followSymbolicLinks: false,
            dot: includeHidden,
            ignore: exclusionPatterns,
        });
        let batch = [];
        for await (const value of stream) {
            batch.push(value.toString());
            if (batch.length !== walkOptions.take) {
                continue;
            }
            yield batch;
            batch = [];
        }
        if (batch.length > 0) {
            yield batch;
        }
    }
    watch(paths, options, events) {
        const matchesIgnoredPath = picomatch(options.ignored ?? [], {
            dot: true,
            nocase: true,
            posix: true,
            strictSlashes: false,
        });
        const watcher = chokidarWatch(paths, {
            ...options,
            followSymlinks: false,
            ignored: (path, stats) => !!stats?.isSymbolicLink() || matchesIgnoredPath(path),
        });
        watcher.on('ready', () => events.onReady?.());
        watcher.on('add', (path) => events.onAdd?.(path));
        watcher.on('change', (path) => events.onChange?.(path));
        watcher.on('unlink', (path) => events.onUnlink?.(path));
        watcher.on('error', (error) => events.onError?.(error));
        return () => watcher.close();
    }
    watchDir = watch;
    asGlob(pathToCrawl) {
        const escapedPath = fastGlob
            .escapePath(pathToCrawl)
            .replaceAll('"', '["]')
            .replaceAll("'", "[']")
            .replaceAll('`', '[`]');
        const extensions = `*{${mimeTypes.getSupportedFileExtensions().join(',')}}`;
        return `${escapedPath}/**/${extensions}`;
    }
};
StorageRepository = StorageRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository])
], StorageRepository);
export { StorageRepository };
//# sourceMappingURL=storage.repository.js.map
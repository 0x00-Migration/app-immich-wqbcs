var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { WorkflowTrigger, } from '@immich/plugin-sdk';
import { HttpException, UnauthorizedException } from '@nestjs/common';
import { join } from 'node:path';
import { DummyValue, OnEvent, OnJob } from "../decorators.js";
import { PluginManifestDto } from "../dtos/plugin-manifest.dto.js";
import { BootstrapEventPriority, DatabaseLock, ImmichEnvironment, ImmichWorker, JobName, JobStatus, QueueName, WorkflowResult, WorkflowType, } from "../enum.js";
import { AlbumService } from "./album.service.js";
import { AssetService } from "./asset.service.js";
import { BaseService } from "./base.service.js";
import { TagService } from "./tag.service.js";
import { isAllowedHost } from "../utils/workflow.js";
const dummy = () => {
    throw new Error(`Calling host functions is not allowed without setting methods[].hostFunctions=true in the plugin manifest`);
};
export class WorkflowExecutionService extends BaseService {
    jwtSecret;
    async onPluginSync() {
        await this.databaseRepository.withLock(DatabaseLock.PluginImport, async () => {
            const { environment, resourcePaths, plugins } = this.configRepository.getEnv();
            await this.importFolder(resourcePaths.corePlugin, { force: environment === ImmichEnvironment.Development });
            if (plugins.external.allow && plugins.external.installFolder) {
                await this.importFolders(plugins.external.installFolder);
            }
        });
    }
    async onPluginLoad() {
        this.jwtSecret = this.cryptoRepository.randomBytesAsText(32);
        const albumService = BaseService.create(AlbumService, this);
        const tagService = BaseService.create(TagService, this);
        const searchAlbums = this.wrap((authDto, ctx, args) => albumService.getAll(authDto, ...args));
        const createAlbum = this.wrap((authDto, ctx, args) => albumService.create(authDto, ...args));
        const addAssetsToAlbum = this.wrap((authDto, ctx, args) => albumService.addAssets(authDto, ...args));
        const addAssetsToAlbums = this.wrap((authDto, ctx, args) => albumService.addAssetsToAlbums(authDto, ...args));
        const httpRequest = this.wrap(async (authDto, context, args) => {
            const hostname = new URL(args[0]).hostname;
            if (!isAllowedHost(hostname, context.allowedHosts)) {
                throw new Error('Hostname did not match any listed in methods[].allowedHosts in the plugin manifest');
            }
            const res = await fetch(...args);
            return {
                ok: res.ok,
                status: res.status,
                body: await res.text(),
            };
        });
        const bulkTagAssets = this.wrap((authDto, ctx, args) => tagService.bulkTagAssets(authDto, ...args));
        const functions = {
            searchAlbums,
            createAlbum,
            addAssetsToAlbum,
            addAssetsToAlbums,
            httpRequest,
            bulkTagAssets,
        };
        const stubs = {
            searchAlbums: dummy,
            createAlbum: dummy,
            addAssetsToAlbum: dummy,
            addAssetsToAlbums: dummy,
            httpRequest: dummy,
            bulkTagAssets: dummy,
        };
        const plugins = await this.pluginRepository.getForLoad();
        for (const { id, name, version, wasmBytes, methods } of plugins) {
            const isMethod = methods.some(({ hostFunctions }) => !hostFunctions);
            if (isMethod) {
                const label = `${name}@${version}`;
                const key = this.getPluginKey({ id, hostFunctions: false });
                try {
                    await this.pluginRepository.load({ key, label, wasmBytes }, { runInWorker: false, functions: stubs });
                    this.logger.log(`Loaded plugin: ${label}`);
                }
                catch (error) {
                    this.logger.error(`Unable to load plugin ${label} (${id})`, error);
                }
            }
            const isMethodWithFunction = methods.some(({ hostFunctions }) => hostFunctions);
            if (!isMethodWithFunction) {
                continue;
            }
            const label = `${name}@${version}/worker`;
            const key = this.getPluginKey({ id, hostFunctions: true });
            try {
                await this.pluginRepository.load({ key, label, wasmBytes }, { runInWorker: true, functions });
                this.logger.log(`Loaded plugin with host functions: ${label}`);
            }
            catch (error) {
                this.logger.error(`Unable to load plugin with host functions ${label} (${id})`, error);
            }
        }
    }
    getPluginKey({ id, hostFunctions }) {
        return id + (hostFunctions ? '/worker' : '');
    }
    wrap(fn) {
        return async (plugin, offset) => {
            try {
                const handle = plugin.read(offset);
                if (!handle) {
                    return plugin.store(JSON.stringify({ success: false, status: 400, message: 'Called host function without input' }));
                }
                const { authToken, args } = handle.json();
                if (!authToken) {
                    throw new Error('authToken is required');
                }
                const context = plugin.hostContext();
                const authDto = this.validate(authToken);
                const response = await fn(authDto, context, args);
                return plugin.store(JSON.stringify({ success: true, response }));
            }
            catch (error) {
                if (error instanceof HttpException) {
                    this.logger.error(`Plugin host exception: ${error}`);
                    return plugin.store(JSON.stringify({ success: false, status: error.getStatus(), message: error.getResponse() }));
                }
                this.logger.error(`Plugin host exception: ${error}`, error?.stack);
                return plugin.store(JSON.stringify({
                    success: false,
                    status: 500,
                    message: `Internal server error: ${error}`,
                }));
            }
        };
    }
    async importFolders(installFolder) {
        try {
            const entries = await this.storageRepository.readdirWithTypes(installFolder);
            for (const entry of entries) {
                if (!entry.isDirectory()) {
                    continue;
                }
                await this.importFolder(join(installFolder, entry.name));
            }
        }
        catch (error) {
            this.logger.error(`Failed to import plugins folder ${installFolder}:`, error);
        }
    }
    async importFolder(folder, options) {
        try {
            const manifestPath = join(folder, 'manifest.json');
            const bytes = await this.storageRepository.readFile(manifestPath);
            const contents = bytes.toString('utf8');
            const sha256hash = this.cryptoRepository.hashSha256(contents);
            if (!options?.force) {
                const match = await this.pluginRepository.getByHash(sha256hash);
                if (match) {
                    this.logger.log(`Plugin up to date (name=${match.name}@${match.version}, hash=${sha256hash.toString('hex')}`);
                    return;
                }
            }
            const dto = JSON.parse(contents);
            const result = PluginManifestDto.schema.safeParse(dto);
            if (!result.success) {
                const issues = result.error.issues.map((issue) => `  - [${issue.path.join('.')}] ${issue.message}`).join('\n');
                this.logger.warn(`Invalid plugin manifest at ${manifestPath}:\n${issues}`);
                return;
            }
            const manifest = result.data;
            const existing = await this.pluginRepository.getByName(manifest.name);
            const wasmPath = `${folder}/${manifest.wasmPath}`;
            const wasmBytes = await this.storageRepository.readFile(wasmPath);
            const plugin = await this.pluginRepository.upsert({
                enabled: true,
                name: manifest.name,
                title: manifest.title,
                description: manifest.description,
                author: manifest.author,
                version: manifest.version,
                templates: manifest.templates,
                wasmBytes,
                sha256hash,
            }, manifest.methods);
            if (existing) {
                this.logger.log(`Upgraded plugin ${manifest.name} (${plugin.methods.length} methods) from ${existing.version} to ${manifest.version} `);
            }
            else {
                this.logger.log(`Imported plugin ${manifest.name}@${manifest.version} (${plugin.methods.length} methods) from ${folder}`);
            }
            return manifest;
        }
        catch {
            this.logger.warn(`Failed to import plugin from ${folder}:`);
        }
    }
    validate(authToken) {
        try {
            const jwt = this.cryptoRepository.verifyJwt(authToken, this.jwtSecret);
            if (!jwt.userId) {
                throw new UnauthorizedException('Invalid token: missing userId');
            }
            return {
                user: {
                    id: jwt.userId,
                },
            };
        }
        catch (error) {
            this.logger.error('Token validation failed:', error);
            throw new UnauthorizedException('Invalid token');
        }
    }
    sign(userId) {
        return this.cryptoRepository.signJwt({ userId }, this.jwtSecret);
    }
    onAssetCreate({ asset: { ownerId: userId, id: assetId } }) {
        return this.onAssetTrigger({ userId, assetId, trigger: WorkflowTrigger.AssetCreate });
    }
    onAssetMetadataExtracted({ userId, assetId, source }) {
        if (source === 'sidecar-write') {
            return;
        }
        return this.onAssetTrigger({ userId, assetId, trigger: WorkflowTrigger.AssetMetadataExtraction });
    }
    onAssetOcrExtracted({ userId, assetId }) {
        return this.onAssetTrigger({ userId, assetId, trigger: WorkflowTrigger.AssetOcrExtraction });
    }
    onAssetTagged({ assetId, userId }) {
        return this.onAssetTrigger({ userId, assetId, trigger: WorkflowTrigger.AssetTagged });
    }
    async onAssetTrigger({ userId, assetId, trigger }) {
        const items = await this.workflowRepository.search({ userId, trigger });
        await this.jobRepository.queueAll(items.map((workflow) => ({
            name: JobName.WorkflowAssetTrigger,
            data: { workflowId: workflow.id, assetId, trigger },
        })));
    }
    handleAssetTrigger({ workflowId, assetId, trigger }) {
        return this.execute(workflowId, (type) => {
            const assetService = BaseService.create(AssetService, this);
            switch (type) {
                case WorkflowType.AssetV1: {
                    return {
                        read: async () => {
                            const asset = await this.workflowRepository.getForAssetV1(assetId, trigger);
                            return {
                                data: { asset },
                                authUserId: asset.ownerId,
                                entityId: asset.id,
                            };
                        },
                        write: async (auth, changes) => {
                            const asset = changes.asset;
                            if (!asset) {
                                return;
                            }
                            await assetService.update(auth, assetId, {
                                isFavorite: asset.isFavorite,
                                visibility: asset.visibility,
                                dateTimeOriginal: asset.exifInfo?.dateTimeOriginal ?? undefined,
                                longitude: asset.exifInfo?.longitude ?? undefined,
                                latitude: asset.exifInfo?.latitude ?? undefined,
                                description: asset.exifInfo?.description ?? undefined,
                                rating: asset.exifInfo?.rating,
                            });
                        },
                    };
                }
            }
        });
    }
    async execute(workflowId, getHandler) {
        const workflow = await this.workflowRepository.getForWorkflowRun(workflowId);
        if (!workflow) {
            return;
        }
        let type;
        for (const targetType of Object.values(WorkflowType)) {
            const isMissing = workflow.steps.some((step) => !step.types.includes(targetType));
            if (!isMissing) {
                type = targetType;
                break;
            }
        }
        if (!type) {
            throw new Error('Unable to infer workflow event type from steps');
        }
        const handler = getHandler(type);
        if (!handler) {
            this.logger.error(`Misconfigured workflow ${workflowId}: no handler for type ${type}`);
            return;
        }
        const { read, write } = handler;
        const readResult = await read(type);
        let data = readResult.data;
        const runId = crypto.randomUUID();
        for (const step of workflow.steps) {
            try {
                const payload = {
                    trigger: workflow.trigger,
                    type,
                    config: step.config ?? {},
                    workflow: {
                        id: workflowId,
                        authToken: this.sign(readResult.authUserId),
                        stepId: step.id,
                    },
                    data,
                };
                const context = {
                    allowedHosts: step.allowedHosts,
                };
                if (step.methodName.startsWith('noop')) {
                    continue;
                }
                const result = await this.pluginRepository.callMethod({
                    pluginKey: this.getPluginKey({ id: step.pluginId, hostFunctions: step.hostFunctions }),
                    methodName: step.methodName,
                }, payload, context);
                if (result?.changes) {
                    await write({
                        user: {
                            id: readResult.authUserId,
                        },
                        session: {
                            id: DummyValue.UUID,
                            hasElevatedPermission: true,
                        },
                    }, result.changes);
                    ({ data } = await read(type));
                }
                if (result?.config) {
                    await this.workflowRepository.updateStep(step.id, { config: result.config });
                }
                const shouldContinue = result?.workflow?.continue ?? true;
                if (!shouldContinue) {
                    if (workflow.logging) {
                        await this.workflowRepository.log({
                            workflowId,
                            result: WorkflowResult.Halted,
                            workflowStepId: step.id,
                            triggerDataId: readResult.entityId,
                            runId,
                        });
                    }
                    this.logger.debug(`Workflow ${workflowId} run ${runId} stopped on step ${step.id}`);
                    return;
                }
            }
            catch (error) {
                this.logger.error(`Error executing workflow ${workflowId} run ${runId}:`, error);
                if (workflow.logging) {
                    await this.workflowRepository.log({
                        workflowId,
                        result: WorkflowResult.Error,
                        workflowStepId: step.id,
                        triggerDataId: readResult.entityId,
                        runId,
                    });
                }
                return JobStatus.Failed;
            }
        }
        if (workflow.logging) {
            await this.workflowRepository.log({
                workflowId,
                result: WorkflowResult.Completed,
                triggerDataId: readResult.entityId,
                runId,
            });
        }
        this.logger.debug(`Workflow ${workflowId} run ${runId} executed successfully`);
    }
}
__decorate([
    OnEvent({ name: 'AppBootstrap', priority: BootstrapEventPriority.PluginSync, workers: [ImmichWorker.Microservices] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WorkflowExecutionService.prototype, "onPluginSync", null);
__decorate([
    OnEvent({ name: 'AppBootstrap', priority: BootstrapEventPriority.PluginLoad, workers: [ImmichWorker.Microservices] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WorkflowExecutionService.prototype, "onPluginLoad", null);
__decorate([
    OnEvent({ name: 'AssetCreate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkflowExecutionService.prototype, "onAssetCreate", null);
__decorate([
    OnEvent({ name: 'AssetMetadataExtracted' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkflowExecutionService.prototype, "onAssetMetadataExtracted", null);
__decorate([
    OnEvent({ name: 'AssetOcrExtracted' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkflowExecutionService.prototype, "onAssetOcrExtracted", null);
__decorate([
    OnEvent({ name: 'AssetTag' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkflowExecutionService.prototype, "onAssetTagged", null);
__decorate([
    OnJob({ name: JobName.WorkflowAssetTrigger, queue: QueueName.Workflow }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkflowExecutionService.prototype, "handleAssetTrigger", null);
//# sourceMappingURL=workflow-execution.service.js.map
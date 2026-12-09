import AsyncLock from 'async-lock';
import { load as loadYaml } from 'js-yaml';
import { cloneDeep, get, isEmpty, isEqual, set } from 'lodash-es';
import { AdminConfigDto, defaults } from "../dtos/config.dto.js";
import { DatabaseLock, SystemMetadataKey } from "../enum.js";
import { getKeysDeep, unsetDeep } from "./misc.js";
const asyncLock = new AsyncLock();
let config = null;
let lastUpdated = null;
export const clearConfigCache = () => {
    config = null;
    lastUpdated = null;
};
export const getConfig = async (repos, { withCache }) => {
    if (!withCache || !config) {
        const timestamp = lastUpdated;
        await asyncLock.acquire(DatabaseLock[DatabaseLock.GetSystemConfig], async () => {
            if (timestamp !== lastUpdated) {
                return;
            }
            config = await buildConfig(repos);
            lastUpdated = Date.now();
        });
    }
    return config;
};
export const updateConfig = async (repos, newConfig) => {
    const { metadataRepo } = repos;
    const partialConfig = {};
    for (const property of getKeysDeep(defaults)) {
        const newValue = get(newConfig, property);
        const isEmpty = [undefined, null, ''].includes(newValue);
        const defaultValue = get(defaults, property);
        const equal = newValue === defaultValue || isEqual(newValue, defaultValue);
        if (isEmpty || equal) {
            continue;
        }
        set(partialConfig, property, newValue);
    }
    await metadataRepo.set(SystemMetadataKey.SystemConfig, partialConfig);
    return getConfig(repos, { withCache: false });
};
const loadFromFile = async ({ metadataRepo, logger }, filepath) => {
    try {
        const file = await metadataRepo.readFile(filepath);
        return loadYaml(file);
    }
    catch (error) {
        logger.error(`Unable to load configuration file: ${filepath}`);
        logger.error(error);
        throw error;
    }
};
const buildConfig = async (repos) => {
    const { configRepo, metadataRepo, logger } = repos;
    const { configFile } = configRepo.getEnv();
    const partial = configFile
        ? await loadFromFile(repos, configFile)
        : await metadataRepo.get(SystemMetadataKey.SystemConfig);
    const rawConfig = cloneDeep(defaults);
    for (const property of getKeysDeep(partial)) {
        set(rawConfig, property, get(partial, property));
    }
    const unknownKeys = cloneDeep(rawConfig);
    for (const property of getKeysDeep(defaults)) {
        unsetDeep(unknownKeys, property);
    }
    if (!isEmpty(unknownKeys)) {
        logger.warn(`Unknown keys found: ${JSON.stringify(unknownKeys, null, 2)}`);
    }
    const result = AdminConfigDto.schema.safeParse(rawConfig);
    if (!result.success) {
        const messages = ['Invalid system config: '];
        for (const issue of result.error.issues) {
            const path = issue.path.join('.');
            messages.push(`  - [${path}] ${issue.message}`);
        }
        if (configFile) {
            throw new Error(messages.join('\n'));
        }
        logger.error('Validation error', messages);
    }
    const config = (result.success ? result.data : rawConfig);
    if (config.server.externalDomain.length > 0) {
        const domain = new URL(config.server.externalDomain);
        const externalDomain = domain.password && domain.username
            ? `${domain.protocol}//${domain.username}:${domain.password}@${domain.host}`
            : domain.origin;
        config.server.externalDomain = externalDomain;
    }
    if (!config.ffmpeg.acceptedVideoCodecs.includes(config.ffmpeg.targetVideoCodec)) {
        config.ffmpeg.acceptedVideoCodecs.push(config.ffmpeg.targetVideoCodec);
    }
    if (!config.ffmpeg.acceptedAudioCodecs.includes(config.ffmpeg.targetAudioCodec)) {
        config.ffmpeg.acceptedAudioCodecs.push(config.ffmpeg.targetAudioCodec);
    }
    config.passkey.enabled = false;
    return config;
};
//# sourceMappingURL=config.js.map
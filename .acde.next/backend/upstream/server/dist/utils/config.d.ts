import { SystemConfig } from "../dtos/config.dto.js";
import { ConfigRepository } from "../repositories/config.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { SystemMetadataRepository } from "../repositories/system-metadata.repository.js";
type RepoDeps = {
    configRepo: ConfigRepository;
    metadataRepo: SystemMetadataRepository;
    logger: LoggingRepository;
};
export declare const clearConfigCache: () => void;
export declare const getConfig: (repos: RepoDeps, { withCache }: {
    withCache: boolean;
}) => Promise<SystemConfig>;
export declare const updateConfig: (repos: RepoDeps, newConfig: SystemConfig) => Promise<SystemConfig>;
export {};

import { ReleaseChannel } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
export interface VersionResponse {
    version: string;
    published_at: string;
}
export interface ServerBuildVersions {
    nodejs: string;
    ffmpeg: string;
    libvips: string;
    exiftool: string;
    imagemagick: string;
}
export declare class ServerInfoRepository {
    private configRepository;
    private logger;
    constructor(configRepository: ConfigRepository, logger: LoggingRepository);
    getLatestRelease(channel: ReleaseChannel): Promise<VersionResponse>;
    buildVersions?: ServerBuildVersions;
    private retrieveVersionFallback;
    getBuildVersions(): Promise<ServerBuildVersions>;
}

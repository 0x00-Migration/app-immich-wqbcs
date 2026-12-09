import { DatabaseConnectionParams } from '@immich/sql-tools';
import { RegisterQueueOptions } from '@nestjs/bullmq';
import { QueueOptions } from 'bullmq';
import { HelmetOptions } from 'helmet';
import { RedisOptions } from 'ioredis';
import { ClsModuleOptions } from 'nestjs-cls';
import { OpenTelemetryModuleOptions } from 'nestjs-otel/lib/interfaces/index.js';
import { ImmichEnvironment, ImmichTelemetry, ImmichWorker, LogFormat, LogLevel } from "../enum.js";
import type { VectorExtension } from "../types.js";
export interface EnvData {
    host?: string;
    port: number;
    environment: ImmichEnvironment;
    configFile?: string;
    logLevel?: LogLevel;
    logFormat?: LogFormat;
    buildMetadata: {
        build?: string;
        buildUrl?: string;
        buildImage?: string;
        buildImageUrl?: string;
        repository?: string;
        repositoryUrl?: string;
        sourceRef?: string;
        sourceCommit?: string;
        sourceUrl?: string;
        thirdPartySourceUrl?: string;
        thirdPartyBugFeatureUrl?: string;
        thirdPartyDocumentationUrl?: string;
        thirdPartySupportUrl?: string;
    };
    bull: {
        config: QueueOptions;
        queues: RegisterQueueOptions[];
    };
    cls: {
        config: ClsModuleOptions;
    };
    helmet: {
        config?: HelmetOptions;
    };
    database: {
        config: DatabaseConnectionParams;
        skipMigrations: boolean;
        vectorExtension?: VectorExtension;
    };
    licensePublicKey: {
        client: string;
        server: string;
    };
    versionCheck: {
        url: string;
    };
    network: {
        trustedProxies: string[];
    };
    otel: OpenTelemetryModuleOptions;
    resourcePaths: {
        lockFile: string;
        geodata: {
            dateFile: string;
            admin1: string;
            admin2: string;
            cities500: string;
            countryInfo: string;
            naturalEarthCountriesPath: string;
        };
        web: {
            root: string;
            indexHtml: string;
        };
        corePlugin: string;
    };
    redis: RedisOptions;
    setup: {
        allow: boolean;
    };
    telemetry: {
        apiPort: number;
        microservicesPort: number;
        metrics: Set<ImmichTelemetry>;
    };
    storage: {
        ignoreMountCheckErrors: boolean;
        mediaLocation?: string;
    };
    workers: ImmichWorker[];
    plugins: {
        external: {
            allow: boolean;
            installFolder?: string;
        };
    };
    noColor: boolean;
    nodeVersion?: string;
}
type CspOptions = Exclude<NonNullable<HelmetOptions['contentSecurityPolicy']>, boolean>;
type CspDirectives = NonNullable<CspOptions['directives']>;
export declare const applyCspHashes: (directives: CspDirectives, manifest: Record<string, string[]>) => CspDirectives;
export declare class ConfigRepository {
    private worker?;
    constructor(worker?: ImmichWorker | undefined);
    getEnv(): EnvData;
    isDev(): boolean;
    isProduction(): boolean;
    getWorker(): ImmichWorker | undefined;
}
export declare const clearEnvCache: () => undefined;
export {};

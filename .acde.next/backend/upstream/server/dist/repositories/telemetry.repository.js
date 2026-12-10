var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ValueType } from '@opentelemetry/api';
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks';
import { PrometheusExporter } from '@opentelemetry/exporter-prometheus';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { IORedisInstrumentation } from '@opentelemetry/instrumentation-ioredis';
import { NestInstrumentation } from '@opentelemetry/instrumentation-nestjs-core';
import { PgInstrumentation } from '@opentelemetry/instrumentation-pg';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { AggregationType } from '@opentelemetry/sdk-metrics';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from '@opentelemetry/semantic-conventions';
import { snakeCase, startCase } from 'lodash-es';
import { MetricService } from 'nestjs-otel';
import { copyMetadataFromFunctionToFunction } from 'nestjs-otel/lib/opentelemetry.utils.js';
import { excludePaths, serverVersion } from "../constants.js";
import { ImmichTelemetry, MetadataKey } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
export class MetricGroupRepository {
    metricService;
    enabled = false;
    constructor(metricService) {
        this.metricService = metricService;
    }
    addToCounter(name, value, options) {
        if (this.enabled) {
            this.metricService.getCounter(name, options).add(value);
        }
    }
    addToGauge(name, value, options) {
        if (this.enabled) {
            this.metricService.getUpDownCounter(name, options).add(value);
        }
    }
    addToHistogram(name, value, options) {
        if (this.enabled) {
            this.metricService.getHistogram(name, options).record(value);
        }
    }
    configure(options) {
        this.enabled = options.enabled;
        return this;
    }
}
const aggregationBoundaries = [
    0.1, 0.25, 0.5, 0.75, 1, 2.5, 5, 7.5, 10, 25, 50, 75, 100, 250, 500, 750, 1000, 2500, 5000, 7500, 10_000,
];
let instance;
export const bootstrapTelemetry = (port) => {
    if (instance) {
        throw new Error('OpenTelemetry SDK already started');
    }
    const { telemetry, host = '::' } = new ConfigRepository().getEnv();
    instance = new NodeSDK({
        resource: resourceFromAttributes({
            [ATTR_SERVICE_NAME]: `immich`,
            [ATTR_SERVICE_VERSION]: serverVersion.toString(),
        }),
        metricReaders: [new PrometheusExporter({ port, host })],
        contextManager: new AsyncLocalStorageContextManager(),
        instrumentations: [
            new HttpInstrumentation({
                enabled: telemetry.metrics.has(ImmichTelemetry.Api),
                ignoreIncomingRequestHook: (request) => excludePaths.some((item) => request.url?.startsWith(item)),
            }),
            new IORedisInstrumentation(),
            new NestInstrumentation(),
            new PgInstrumentation(),
        ],
        views: [
            {
                instrumentName: '*',
                instrumentUnit: 'ms',
                aggregation: {
                    type: AggregationType.EXPLICIT_BUCKET_HISTOGRAM,
                    options: { boundaries: aggregationBoundaries },
                },
            },
        ],
    });
    instance.start();
};
export const teardownTelemetry = async () => {
    if (!instance) {
        return;
    }
    await instance.shutdown();
    instance = undefined;
};
let TelemetryRepository = class TelemetryRepository {
    metricService;
    reflect;
    configRepository;
    logger;
    api;
    host;
    jobs;
    repo;
    constructor(metricService, reflect, configRepository, logger) {
        this.metricService = metricService;
        this.reflect = reflect;
        this.configRepository = configRepository;
        this.logger = logger;
        const { telemetry } = this.configRepository.getEnv();
        const { metrics } = telemetry;
        this.api = new MetricGroupRepository(metricService).configure({ enabled: metrics.has(ImmichTelemetry.Api) });
        this.host = new MetricGroupRepository(metricService).configure({ enabled: metrics.has(ImmichTelemetry.Host) });
        this.jobs = new MetricGroupRepository(metricService).configure({ enabled: metrics.has(ImmichTelemetry.Job) });
        this.repo = new MetricGroupRepository(metricService).configure({ enabled: metrics.has(ImmichTelemetry.Repo) });
    }
    setup({ repositories }) {
        const { telemetry } = this.configRepository.getEnv();
        const { metrics } = telemetry;
        if (!metrics.has(ImmichTelemetry.Repo)) {
            return;
        }
        for (const Repository of repositories) {
            const isEnabled = this.reflect.get(MetadataKey.TelemetryEnabled, Repository) ?? true;
            if (!isEnabled) {
                this.logger.debug(`Telemetry disabled for ${Repository.name}`);
                continue;
            }
            this.wrap(Repository);
        }
    }
    wrap(Repository) {
        const className = Repository.name;
        const descriptors = Object.getOwnPropertyDescriptors(Repository.prototype);
        const unit = 'ms';
        for (const [propName, descriptor] of Object.entries(descriptors)) {
            const isMethod = typeof descriptor.value === 'function' && propName !== 'constructor';
            if (!isMethod) {
                continue;
            }
            const method = descriptor.value;
            const propertyName = snakeCase(propName);
            const metricName = `${snakeCase(className).replaceAll(/_(?=(repository)|(controller)|(provider)|(service)|(module))/g, '.')}.${propertyName}.duration`;
            const histogram = this.metricService.getHistogram(metricName, {
                prefix: 'immich',
                description: `The elapsed time in ${unit} for the ${startCase(className)} to ${propertyName.toLowerCase()}`,
                unit,
                valueType: ValueType.DOUBLE,
            });
            descriptor.value = function (...args) {
                const start = performance.now();
                const result = method.apply(this, args);
                void Promise.resolve(result)
                    .then(() => histogram.record(performance.now() - start, {}))
                    .catch(() => {
                });
                return result;
            };
            copyMetadataFromFunctionToFunction(method, descriptor.value);
            Object.defineProperty(Repository.prototype, propName, descriptor);
        }
    }
};
TelemetryRepository = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MetricService,
        Reflector,
        ConfigRepository,
        LoggingRepository])
], TelemetryRepository);
export { TelemetryRepository };
//# sourceMappingURL=telemetry.repository.js.map
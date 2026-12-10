var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var EventRepository_1;
import { Injectable } from '@nestjs/common';
import { ModuleRef, Reflector } from '@nestjs/core';
import { orderBy } from 'lodash-es';
import { ImmichWorker, MetadataKey } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
let EventRepository = EventRepository_1 = class EventRepository {
    moduleRef;
    configRepository;
    logger;
    emitHandlers = {};
    constructor(moduleRef, configRepository, logger) {
        this.moduleRef = moduleRef;
        this.configRepository = configRepository;
        this.logger = logger;
        this.logger.setContext(EventRepository_1.name);
    }
    setup({ services }) {
        const reflector = this.moduleRef.get(Reflector, { strict: false });
        const items = [];
        const worker = this.configRepository.getWorker();
        if (!worker) {
            throw new Error('Unable to determine worker type');
        }
        for (const Service of services) {
            const instance = this.moduleRef.get(Service);
            const ctx = Object.getPrototypeOf(instance);
            for (const property of Object.getOwnPropertyNames(ctx)) {
                const descriptor = Object.getOwnPropertyDescriptor(ctx, property);
                if (!descriptor || descriptor.get || descriptor.set) {
                    continue;
                }
                const handler = instance[property];
                if (typeof handler !== 'function') {
                    continue;
                }
                const event = reflector.get(MetadataKey.EventConfig, handler);
                if (!event) {
                    continue;
                }
                const workers = event.workers ?? Object.values(ImmichWorker);
                if (!workers.includes(worker)) {
                    continue;
                }
                items.push({
                    event: event.name,
                    priority: event.priority || 0,
                    server: event.server ?? false,
                    handler: handler.bind(instance),
                    label: `${Service.name}.${handler.name}`,
                });
            }
        }
        const handlers = orderBy(items, ['priority'], ['asc']);
        for (const handler of handlers) {
            this.addHandler(handler);
        }
    }
    addHandler(item) {
        const event = item.event;
        if (!Object.hasOwn(this.emitHandlers, event)) {
            this.emitHandlers[event] = [];
        }
        this.emitHandlers[event].push(item);
    }
    emit(event, ...args) {
        return this.onEvent({ name: event, args, server: false });
    }
    async onEvent(event) {
        const handlers = this.emitHandlers[event.name] || [];
        for (const { handler, server } of handlers) {
            if (!server && event.server) {
                continue;
            }
            await handler(...event.args);
        }
    }
};
EventRepository = EventRepository_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ModuleRef,
        ConfigRepository,
        LoggingRepository])
], EventRepository);
export { EventRepository };
//# sourceMappingURL=event.repository.js.map
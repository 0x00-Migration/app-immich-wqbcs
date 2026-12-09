var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var WebsocketRepository_1;
import { Injectable } from '@nestjs/common';
import { WebSocketGateway, WebSocketServer, } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { EventRepository } from "./event.repository.js";
import { LoggingRepository } from "./logging.repository.js";
import { handlePromiseError } from "../utils/misc.js";
export const serverEvents = [
    'ConfigUpdate',
    'AppRestart',
    'LibraryCreate',
    'LibraryUpdate',
    'LibraryDelete',
    'HlsSegmentRequest',
    'HlsSegmentResult',
    'HlsHeartbeat',
    'HlsSessionRequest',
    'HlsSessionResult',
    'HlsSessionEnd',
];
let WebsocketRepository = WebsocketRepository_1 = class WebsocketRepository {
    eventRepository;
    logger;
    authFn;
    server;
    constructor(eventRepository, logger) {
        this.eventRepository = eventRepository;
        this.logger = logger;
        this.logger.setContext(WebsocketRepository_1.name);
    }
    afterInit(server) {
        this.logger.log('Initialized websocket server');
        for (const event of serverEvents) {
            server.on(event, (...args) => {
                this.logger.debug(`Server event: ${event} (receive)`);
                handlePromiseError(this.eventRepository.onEvent({ name: event, args, server: true }), this.logger);
            });
        }
    }
    async handleConnection(client) {
        try {
            this.logger.log(`Websocket Connect:    ${client.id}`);
            const auth = await this.authenticate(client);
            await client.join(auth.user.id);
            if (auth.session) {
                await client.join(auth.session.id);
            }
            await this.eventRepository.emit('WebsocketConnect', { userId: auth.user.id });
        }
        catch (error) {
            this.logger.error(`Websocket connection error: ${error}`, error?.stack);
            client.emit('error', 'unauthorized');
            client.disconnect();
        }
    }
    async handleDisconnect(client) {
        this.logger.log(`Websocket Disconnect: ${client.id}`);
        await client.leave(client.nsp.name);
    }
    clientSend(event, room, ...data) {
        this.server?.to(room).emit(event, ...data);
    }
    clientBroadcast(event, ...data) {
        this.server?.emit(event, ...data);
    }
    serverSend(event, ...args) {
        this.logger.debug(`Server event: ${event} (send)`);
        this.server?.serverSideEmit(event, ...args);
    }
    setAuthFn(fn) {
        this.authFn = fn;
    }
    async authenticate(client) {
        if (!this.authFn) {
            throw new Error('Auth function not set');
        }
        return this.authFn(client);
    }
};
__decorate([
    WebSocketServer(),
    __metadata("design:type", Server)
], WebsocketRepository.prototype, "server", void 0);
WebsocketRepository = WebsocketRepository_1 = __decorate([
    WebSocketGateway({
        cors: true,
        path: '/api/socket.io',
        transports: ['websocket'],
    }),
    Injectable(),
    __metadata("design:paramtypes", [EventRepository,
        LoggingRepository])
], WebsocketRepository);
export { WebsocketRepository };
//# sourceMappingURL=websocket.repository.js.map
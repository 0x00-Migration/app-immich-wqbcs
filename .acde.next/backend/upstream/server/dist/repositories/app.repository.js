var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { createAdapter } from '@socket.io/redis-adapter';
import { Redis } from 'ioredis';
import { Server as SocketIO } from 'socket.io';
import { ExitCode } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
let AppRepository = class AppRepository {
    closeFn;
    exitApp() {
        void this.closeFn?.().finally(() => process.exit(ExitCode.AppRestart));
        setTimeout(() => process.exit(ExitCode.AppRestart), 2000);
    }
    setCloseFn(fn) {
        this.closeFn = fn;
    }
    async sendOneShotAppRestart(state) {
        const server = new SocketIO();
        const { redis } = new ConfigRepository().getEnv();
        const pubClient = new Redis({ ...redis, lazyConnect: true });
        const subClient = pubClient.duplicate();
        await Promise.all([pubClient.connect(), subClient.connect()]);
        server.adapter(createAdapter(pubClient, subClient));
        server.emit('AppRestartV1', state, async () => {
            const responses = await server.serverSideEmitWithAck('AppRestart', state);
            if (responses.some((response) => response !== 'ok')) {
                throw new Error("One or more node(s) returned a non-'ok' response to our restart request!");
            }
            pubClient.disconnect();
            subClient.disconnect();
        });
    }
};
AppRepository = __decorate([
    Injectable()
], AppRepository);
export { AppRepository };
//# sourceMappingURL=app.repository.js.map
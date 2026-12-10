import { IoAdapter } from '@nestjs/platform-socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { Redis } from 'ioredis';
import { ConfigRepository } from "../repositories/config.repository.js";
export class WebSocketAdapter extends IoAdapter {
    app;
    constructor(app) {
        super(app);
        this.app = app;
    }
    createIOServer(port, options) {
        const { redis } = this.app.get(ConfigRepository).getEnv();
        const server = super.createIOServer(port, options);
        const pubClient = new Redis(redis);
        const subClient = pubClient.duplicate();
        const isImmichSocket = !options?.path || options.path === '/api/socket.io';
        const adapterOpts = {
            key: isImmichSocket ? undefined : `socket.io` + options.path,
        };
        server.adapter(createAdapter(pubClient, subClient, adapterOpts));
        return server;
    }
}
//# sourceMappingURL=websocket.adapter.js.map
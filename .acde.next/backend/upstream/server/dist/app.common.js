import { json, urlencoded } from 'body-parser';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import helmetMiddleware from 'helmet';
import { existsSync } from 'node:fs';
import sirv from 'sirv';
import { IMMICH_SERVER_START, excludePaths, serverVersion } from "./constants.js";
import { WebSocketAdapter } from "./middleware/websocket.adapter.js";
import { ConfigRepository } from "./repositories/config.repository.js";
import { LoggingRepository } from "./repositories/logging.repository.js";
import { bootstrapTelemetry } from "./repositories/telemetry.repository.js";
import { useSwagger } from "./utils/misc.js";
export function configureTelemetry() {
    const { telemetry } = new ConfigRepository().getEnv();
    if (telemetry.metrics.size > 0) {
        bootstrapTelemetry(telemetry.apiPort);
    }
}
export async function configureExpress(app, { permitSwaggerWrite = true, ssr, }) {
    const configRepository = app.get(ConfigRepository);
    const { environment, host, port, helmet, resourcePaths, network } = configRepository.getEnv();
    const logger = await app.resolve(LoggingRepository);
    logger.setContext('Bootstrap');
    app.useLogger(logger);
    app.set('trust proxy', ['loopback', ...network.trustedProxies]);
    app.set('etag', 'strong');
    if (helmet.config) {
        app.use(helmetMiddleware(helmet.config));
        logger.log('Initialized helmet middleware');
    }
    app.use(cookieParser());
    app.use(json({ limit: '10mb' }));
    app.use(urlencoded({ limit: '10mb' }));
    if (configRepository.isDev()) {
        app.enableCors();
    }
    app.setGlobalPrefix('api', { exclude: excludePaths });
    app.useWebSocketAdapter(new WebSocketAdapter(app));
    useSwagger(app, { write: configRepository.isDev() && permitSwaggerWrite });
    if (existsSync(resourcePaths.web.root)) {
        app.use(sirv(resourcePaths.web.root, {
            etag: true,
            gzip: true,
            brotli: true,
            extensions: [],
            setHeaders: (res, pathname) => {
                if (pathname.startsWith(`/_app/immutable`) && res.statusCode === 200) {
                    res.setHeader('cache-control', 'public,max-age=31536000,immutable');
                }
            },
        }));
    }
    app.use(app.get(ssr).ssr(excludePaths));
    app.use(compression());
    const server = await (host ? app.listen(port, host) : app.listen(port));
    server.requestTimeout = 24 * 60 * 60 * 1000;
    server.on('connection', (socket) => {
        socket.on('error', (error) => {
            logger.debug(`Socket error: ${error.message}`);
        });
    });
    logger.log(`${IMMICH_SERVER_START} on ${await app.getUrl()} [v${serverVersion}] [${environment}] `);
}
//# sourceMappingURL=app.common.js.map
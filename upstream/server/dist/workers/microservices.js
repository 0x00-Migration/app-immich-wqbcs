import { NestFactory } from '@nestjs/core';
import { isMainThread } from 'node:worker_threads';
import { MicroservicesModule } from "../app.module.js";
import { serverVersion } from "../constants.js";
import { WebSocketAdapter } from "../middleware/websocket.adapter.js";
import { AppRepository } from "../repositories/app.repository.js";
import { ConfigRepository } from "../repositories/config.repository.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { bootstrapTelemetry } from "../repositories/telemetry.repository.js";
import { isStartUpError } from "../utils/misc.js";
export async function bootstrap() {
    const { telemetry } = new ConfigRepository().getEnv();
    if (telemetry.metrics.size > 0) {
        bootstrapTelemetry(telemetry.microservicesPort);
    }
    const app = await NestFactory.create(MicroservicesModule, { bufferLogs: true });
    const logger = await app.resolve(LoggingRepository);
    const configRepository = app.get(ConfigRepository);
    app.get(AppRepository).setCloseFn(() => app.close());
    const { environment, host } = configRepository.getEnv();
    logger.setContext('Bootstrap');
    app.useLogger(logger);
    app.useWebSocketAdapter(new WebSocketAdapter(app));
    await (host ? app.listen(0, host) : app.listen(0));
    logger.log(`Immich Microservices is running [v${serverVersion}] [${environment}] `);
}
if (!isMainThread) {
    bootstrap().catch((error) => {
        if (!isStartUpError(error)) {
            console.error(error);
        }
        throw error;
    });
}
//# sourceMappingURL=microservices.js.map
import { NestFactory } from '@nestjs/core';
import { configureExpress, configureTelemetry } from "../app.common.js";
import { ApiModule } from "../app.module.js";
import { AppRepository } from "../repositories/app.repository.js";
import { ApiService } from "../services/api.service.js";
import { isStartUpError } from "../utils/misc.js";
async function bootstrap() {
    process.title = 'immich-api';
    configureTelemetry();
    const app = await NestFactory.create(ApiModule, {
        bufferLogs: true,
        moduleIdGeneratorAlgorithm: 'deep-hash',
        routeConflictPolicy: { duplicate: 'error' },
        routeResolutionStrategy: 'specificity',
    });
    app.get(AppRepository).setCloseFn(() => app.close());
    void configureExpress(app, {
        ssr: ApiService,
    });
}
bootstrap().catch((error) => {
    if (!isStartUpError(error)) {
        console.error(error);
    }
    process.exit(1);
});
//# sourceMappingURL=api.js.map
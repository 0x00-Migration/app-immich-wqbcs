import { NestFactory } from '@nestjs/core';
import { configureExpress, configureTelemetry } from "../app.common.js";
import { MaintenanceModule } from "../app.module.js";
import { MaintenanceWorkerService } from "../maintenance/maintenance-worker.service.js";
import { AppRepository } from "../repositories/app.repository.js";
import { isStartUpError } from "../utils/misc.js";
async function bootstrap() {
    process.title = 'immich-maintenance';
    configureTelemetry();
    const app = await NestFactory.create(MaintenanceModule, {
        bufferLogs: true,
        moduleIdGeneratorAlgorithm: 'deep-hash',
        routeConflictPolicy: { duplicate: 'error' },
        routeResolutionStrategy: 'specificity',
    });
    app.get(AppRepository).setCloseFn(() => app.close());
    void configureExpress(app, {
        permitSwaggerWrite: false,
        ssr: MaintenanceWorkerService,
    });
}
bootstrap().catch((error) => {
    if (!isStartUpError(error)) {
        console.error(error);
    }
    process.exit(1);
});
//# sourceMappingURL=maintenance.js.map
import { NestExpressApplication } from '@nestjs/platform-express';
import { MaintenanceWorkerService } from "./maintenance/maintenance-worker.service.js";
import { ApiService } from "./services/api.service.js";
export declare function configureTelemetry(): void;
export declare function configureExpress(app: NestExpressApplication, { permitSwaggerWrite, ssr, }: {
    permitSwaggerWrite?: boolean;
    ssr: typeof ApiService | typeof MaintenanceWorkerService;
}): Promise<void>;

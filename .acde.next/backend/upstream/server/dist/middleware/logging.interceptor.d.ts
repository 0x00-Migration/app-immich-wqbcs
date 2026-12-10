import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { LoggingRepository } from "../repositories/logging.repository.js";
export declare class LoggingInterceptor implements NestInterceptor {
    private logger;
    constructor(logger: LoggingRepository);
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any>;
}

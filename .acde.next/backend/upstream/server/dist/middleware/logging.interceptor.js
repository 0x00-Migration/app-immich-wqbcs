var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var LoggingInterceptor_1;
import { Injectable } from '@nestjs/common';
import { finalize } from 'rxjs';
import { LoggingRepository } from "../repositories/logging.repository.js";
const maxArrayLength = 100;
const replacer = (key, value) => {
    if (key.toLowerCase().includes('password')) {
        return '********';
    }
    if (Array.isArray(value) && value.length > maxArrayLength) {
        return [...value.slice(0, maxArrayLength), `...and ${value.length - maxArrayLength} more`];
    }
    return value;
};
let LoggingInterceptor = LoggingInterceptor_1 = class LoggingInterceptor {
    logger;
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(LoggingInterceptor_1.name);
    }
    intercept(context, next) {
        const handler = context.switchToHttp();
        const req = handler.getRequest();
        const res = handler.getResponse();
        const { method, ip, url } = req;
        const start = performance.now();
        return next.handle().pipe(finalize(() => {
            const finish = performance.now();
            const duration = (finish - start).toFixed(2);
            const { statusCode } = res;
            this.logger.debug(`${method} ${url} ${statusCode} ${duration}ms ${ip}`);
            if (req.body && Object.keys(req.body).length > 0) {
                this.logger.verbose(JSON.stringify(req.body, replacer));
            }
        }));
    }
};
LoggingInterceptor = LoggingInterceptor_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository])
], LoggingInterceptor);
export { LoggingInterceptor };
//# sourceMappingURL=logging.interceptor.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ErrorInterceptor_1;
import { Injectable, InternalServerErrorException, } from '@nestjs/common';
import { catchError, throwError } from 'rxjs';
import { LoggingRepository } from "../repositories/logging.repository.js";
import { isHttpException, onRouteError } from "../utils/logger.js";
import { routeToErrorMessage } from "../utils/misc.js";
let ErrorInterceptor = ErrorInterceptor_1 = class ErrorInterceptor {
    logger;
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(ErrorInterceptor_1.name);
    }
    intercept(context, next) {
        const req = context.switchToHttp().getRequest();
        const res = context.switchToHttp().getResponse();
        return next.handle().pipe(catchError((error) => throwError(() => {
            if (isHttpException(error)) {
                return error;
            }
            onRouteError(req, res, error, this.logger);
            const message = routeToErrorMessage(context.getHandler().name);
            return new InternalServerErrorException(message);
        })));
    }
};
ErrorInterceptor = ErrorInterceptor_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LoggingRepository])
], ErrorInterceptor);
export { ErrorInterceptor };
//# sourceMappingURL=error.interceptor.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var GlobalExceptionFilter_1;
import { Catch } from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { ZodSerializationException, ZodValidationException } from 'nestjs-zod';
import { ZodError } from 'zod';
import { ImmichHeader } from "../enum.js";
import { LoggingRepository } from "../repositories/logging.repository.js";
import { isHttpException, onRouteError } from "../utils/logger.js";
let GlobalExceptionFilter = GlobalExceptionFilter_1 = class GlobalExceptionFilter {
    logger;
    cls;
    constructor(logger, cls) {
        this.logger = logger;
        this.cls = cls;
        this.logger.setContext(GlobalExceptionFilter_1.name);
    }
    catch(error, host) {
        const http = host.switchToHttp();
        this.handleError(http.getRequest(), http.getResponse(), error);
    }
    handleError(req, res, error) {
        const { canWrite } = onRouteError(req, res, error, this.logger);
        if (!canWrite) {
            return;
        }
        const { status, body } = this.fromError(error);
        res
            .header({
            [ImmichHeader.CorrelationId]: this.cls.getId(),
            'Content-Type': 'application/json',
        })
            .status(status)
            .json(body);
    }
    fromError(error) {
        if (isHttpException(error)) {
            const status = error.getStatus();
            const response = error.getResponse();
            const body = typeof response === 'string' ? { message: response } : { ...response };
            if (error instanceof ZodValidationException || error instanceof ZodSerializationException) {
                const zodError = error.getZodError();
                if (zodError instanceof ZodError && zodError.issues.length > 0) {
                    return {
                        status,
                        body: { message: 'Validation failed', errors: zodError.issues },
                    };
                }
            }
            delete body['error'];
            delete body['statusCode'];
            return { status, body };
        }
        return {
            status: 500,
            body: {
                message: 'Internal server error',
            },
        };
    }
};
GlobalExceptionFilter = GlobalExceptionFilter_1 = __decorate([
    Catch(),
    __metadata("design:paramtypes", [LoggingRepository,
        ClsService])
], GlobalExceptionFilter);
export { GlobalExceptionFilter };
//# sourceMappingURL=global-exception.filter.js.map
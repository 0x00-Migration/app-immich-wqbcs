import { HttpException } from '@nestjs/common';
const isRequestAborted = (request) => request.destroyed && !request.complete;
export const isHttpException = (error) => error instanceof HttpException;
export const isConnectionAbortedError = (error) => error.code === 'ECONNABORTED';
export const onRouteError = (req, res, error, logger) => {
    if (res.headersSent || isConnectionAbortedError(error) || (req && isRequestAborted(req))) {
        logger.debug(`Client aborted request: ${error}`);
        return { canWrite: false };
    }
    if (isHttpException(error)) {
        const status = error.getStatus();
        const response = error.getResponse();
        logger.debug(`HttpException(${status}): ${JSON.stringify(response)}`);
        return { canWrite: true };
    }
    if (error instanceof Error) {
        logger.error(`Unknown error: ${error}`, error?.stack);
        return { canWrite: true };
    }
    return { canWrite: true };
};
//# sourceMappingURL=logger.js.map
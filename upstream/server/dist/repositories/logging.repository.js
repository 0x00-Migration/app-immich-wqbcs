var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var LoggingRepository_1;
import { ConsoleLogger, Inject, Injectable, Scope } from '@nestjs/common';
import { isLogLevelEnabled } from '@nestjs/common/services/utils/is-log-level-enabled.util';
import { ClsService } from 'nestjs-cls';
import { Telemetry } from "../decorators.js";
import { LogFormat, LogLevel } from "../enum.js";
import { ConfigRepository } from "./config.repository.js";
const LOG_LEVELS = [LogLevel.Verbose, LogLevel.Debug, LogLevel.Log, LogLevel.Warn, LogLevel.Error, LogLevel.Fatal];
var LogColor;
(function (LogColor) {
    LogColor[LogColor["RED"] = 31] = "RED";
    LogColor[LogColor["GREEN"] = 32] = "GREEN";
    LogColor[LogColor["YELLOW"] = 33] = "YELLOW";
    LogColor[LogColor["BLUE"] = 34] = "BLUE";
    LogColor[LogColor["MAGENTA_BRIGHT"] = 95] = "MAGENTA_BRIGHT";
    LogColor[LogColor["CYAN_BRIGHT"] = 96] = "CYAN_BRIGHT";
})(LogColor || (LogColor = {}));
let appName;
let logLevels = [LogLevel.Log, LogLevel.Warn, LogLevel.Error, LogLevel.Fatal];
export class MyConsoleLogger extends ConsoleLogger {
    cls;
    isColorEnabled;
    constructor(cls, options) {
        super(options?.context || MyConsoleLogger.name, {
            json: options?.json ?? false,
        });
        this.cls = cls;
        this.isColorEnabled = !options?.json && (options?.color || false);
    }
    isLevelEnabled(level) {
        return isLogLevelEnabled(level, logLevels);
    }
    formatContext(context) {
        let prefix = appName || '';
        if (context) {
            prefix += (prefix ? ':' : '') + context;
        }
        const correlationId = this.cls?.getId();
        if (correlationId) {
            prefix += `~${correlationId}`;
        }
        if (!prefix) {
            return '';
        }
        return this.colors.yellow(`[${prefix}]`) + ' ';
    }
    colors = {
        red: (text) => this.withColor(text, LogColor.RED),
        green: (text) => this.withColor(text, LogColor.GREEN),
        yellow: (text) => this.withColor(text, LogColor.YELLOW),
        blue: (text) => this.withColor(text, LogColor.BLUE),
        magentaBright: (text) => this.withColor(text, LogColor.MAGENTA_BRIGHT),
        cyanBright: (text) => this.withColor(text, LogColor.CYAN_BRIGHT),
    };
    withColor(text, color) {
        return this.isColorEnabled ? `\u{1B}[${color}m${text}\u{1B}[39m` : text;
    }
}
let LoggingRepository = LoggingRepository_1 = class LoggingRepository {
    logger;
    constructor(cls, configRepository) {
        let isNoColor = false;
        let logFormat = LogFormat.Console;
        if (configRepository) {
            const env = configRepository.getEnv();
            isNoColor = env.noColor;
            logFormat = env.logFormat ?? logFormat;
        }
        this.logger = new MyConsoleLogger(cls, {
            context: LoggingRepository_1.name,
            json: logFormat === LogFormat.Json,
            color: !isNoColor,
        });
    }
    static create(context) {
        const logger = new LoggingRepository_1(undefined, undefined);
        if (context) {
            logger.setContext(context);
        }
        return logger;
    }
    setAppName(name) {
        appName = name.charAt(0).toUpperCase() + name.slice(1);
    }
    setContext(context) {
        this.logger.setContext(context);
    }
    isLevelEnabled(level) {
        return this.logger.isLevelEnabled(level);
    }
    setLogLevel(level) {
        logLevels = level ? LOG_LEVELS.slice(LOG_LEVELS.indexOf(level)) : [];
    }
    getLogLevel() {
        return logLevels[0] || LogLevel.Fatal;
    }
    verbose(message, ...details) {
        this.handleMessage(LogLevel.Verbose, message, details);
    }
    verboseFn(message, ...details) {
        this.handleFunction(LogLevel.Verbose, message, details);
    }
    debug(message, ...details) {
        this.handleMessage(LogLevel.Debug, message, details);
    }
    debugFn(message, ...details) {
        this.handleFunction(LogLevel.Debug, message, details);
    }
    log(message, ...details) {
        this.handleMessage(LogLevel.Log, message, details);
    }
    warn(message, ...details) {
        this.handleMessage(LogLevel.Warn, message, details);
    }
    error(message, ...details) {
        this.handleMessage(LogLevel.Error, message, details);
    }
    fatal(message, ...details) {
        this.handleMessage(LogLevel.Fatal, message, details);
    }
    deprecate(message) {
        this.warn(`[Deprecated] ${message}`);
    }
    handleFunction(level, message, details) {
        if (this.logger.isLevelEnabled(level)) {
            this.handleMessage(level, message(), details);
        }
    }
    handleMessage(level, message, details) {
        switch (level) {
            case LogLevel.Verbose: {
                this.logger.verbose(message, ...details);
                break;
            }
            case LogLevel.Debug: {
                this.logger.debug(message, ...details);
                break;
            }
            case LogLevel.Log: {
                this.logger.log(message, ...details);
                break;
            }
            case LogLevel.Warn: {
                this.logger.warn(message, ...details);
                break;
            }
            case LogLevel.Error: {
                this.logger.error(message, ...details);
                break;
            }
            case LogLevel.Fatal: {
                this.logger.fatal(message, ...details);
                break;
            }
        }
    }
};
LoggingRepository = LoggingRepository_1 = __decorate([
    Injectable({ scope: Scope.TRANSIENT }),
    Telemetry({ enabled: false }),
    __param(0, Inject(ClsService)),
    __param(1, Inject(ConfigRepository)),
    __metadata("design:paramtypes", [Object, Object])
], LoggingRepository);
export { LoggingRepository };
//# sourceMappingURL=logging.repository.js.map
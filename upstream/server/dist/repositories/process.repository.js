var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { fork, spawn } from 'node:child_process';
import { constants } from 'node:fs';
import { access } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { Duplex } from 'node:stream';
let ProcessRepository = class ProcessRepository {
    spawn = spawn;
    availableParallelism = availableParallelism;
    async isCommandAvailable(command) {
        const directories = (process.env.PATH ?? '').split(path.delimiter).filter(Boolean);
        const found = await Promise.all(directories.map((directory) => access(path.join(directory, command), constants.X_OK)
            .then(() => true)
            .catch(() => false)));
        return found.includes(true);
    }
    spawnDuplexStream(command, args, options) {
        let isStdinClosed = false;
        let drainCallback;
        const process = this.spawn(command, args, options);
        const duplex = new Duplex({
            write(chunk, encoding, callback) {
                if (isStdinClosed) {
                    return callback();
                }
                if (process.stdin.write(chunk, encoding)) {
                    callback();
                }
                else {
                    drainCallback = callback;
                    process.stdin.once('drain', () => {
                        drainCallback = undefined;
                        callback();
                    });
                }
            },
            read() {
            },
            final(callback) {
                if (isStdinClosed) {
                    callback();
                }
                else {
                    process.stdin.end(callback);
                }
            },
            destroy(error, callback) {
                if (process.exitCode === null && process.signalCode === null) {
                    process.kill();
                }
                callback(error);
            },
        });
        process.stdout.on('data', (chunk) => {
            if (!duplex.push(chunk)) {
                process.stdout.pause();
            }
        });
        duplex.on('resume', () => process.stdout.resume());
        let isStdoutClosed = false;
        function close(error) {
            isStdinClosed = true;
            if (error) {
                duplex.destroy(error);
            }
            else if (isStdoutClosed && typeof process.exitCode === 'number') {
                duplex.push(null);
            }
        }
        process.stdout.on('close', () => {
            isStdoutClosed = true;
            close();
        });
        process.on('error', close);
        process.stdout.on('error', close);
        process.stdin.on('error', (error) => {
            if (error?.code === 'EPIPE') {
                try {
                    drainCallback();
                }
                catch (error) {
                    close(error);
                }
            }
            else {
                close(error);
            }
        });
        let stderr = '';
        process.stderr.on('data', (chunk) => (stderr += chunk));
        process.on('exit', (code) => {
            console.info(`${command} exited (${code})`);
            if (code === 0) {
                close();
            }
            else {
                close(new Error(`${command} non-zero exit code (${code})\n${stderr}`));
            }
        });
        return Object.assign(duplex, { _process: process });
    }
    fork(...args) {
        return fork(...args);
    }
};
ProcessRepository = __decorate([
    Injectable()
], ProcessRepository);
export { ProcessRepository };
//# sourceMappingURL=process.repository.js.map
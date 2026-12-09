import { SpawnOptionsWithoutStdio, fork, spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { Duplex } from 'node:stream';
export declare class ProcessRepository {
    spawn: typeof spawn;
    availableParallelism: typeof availableParallelism;
    isCommandAvailable(command: string): Promise<boolean>;
    spawnDuplexStream(command: string, args?: readonly string[], options?: SpawnOptionsWithoutStdio): Duplex;
    fork(...args: Parameters<typeof fork>): ReturnType<typeof fork>;
}

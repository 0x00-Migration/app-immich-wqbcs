import { Kysely, sql } from 'kysely';
import { CommandFactory } from 'nest-commander';
import { fork } from 'node:child_process';
import { dirname, join } from 'node:path';
import { Worker } from 'node:worker_threads';
import { DatabaseLock, ExitCode, ImmichWorker, LogLevel, SystemMetadataKey } from "./enum.js";
import { ConfigRepository } from "./repositories/config.repository.js";
import { SystemMetadataRepository } from "./repositories/system-metadata.repository.js";
import { getKyselyConfig } from "./utils/database.js";
class Workers {
    workers = {};
    restarting = false;
    async bootstrap() {
        const isMaintenanceMode = await this.isMaintenanceMode();
        const { workers } = new ConfigRepository().getEnv();
        if (isMaintenanceMode) {
            this.startWorker(ImmichWorker.Maintenance);
        }
        else {
            await this.waitForFreeLock();
            for (const worker of workers) {
                this.startWorker(worker);
            }
        }
    }
    async isMaintenanceMode() {
        const { database } = new ConfigRepository().getEnv();
        const { log: _, ...kyselyConfig } = getKyselyConfig(database.config);
        const kysely = new Kysely(kyselyConfig);
        const systemMetadataRepository = new SystemMetadataRepository(kysely);
        try {
            const value = await systemMetadataRepository.get(SystemMetadataKey.MaintenanceMode);
            return value?.isMaintenanceMode || false;
        }
        catch (error) {
            if (error.code === '42P01') {
                return false;
            }
            throw error;
        }
        finally {
            await kysely.destroy();
        }
    }
    async waitForFreeLock() {
        const { database } = new ConfigRepository().getEnv();
        const kysely = new Kysely(getKyselyConfig(database.config));
        let isLocked = false;
        while (!isLocked) {
            isLocked = await kysely.connection().execute(async (conn) => {
                const { rows } = await sql `SELECT pg_try_advisory_lock(${DatabaseLock.MaintenanceOperation})`.execute(conn);
                const isLocked = rows[0].pg_try_advisory_lock;
                if (isLocked) {
                    await sql `SELECT pg_advisory_unlock(${DatabaseLock.MaintenanceOperation})`.execute(conn);
                }
                return isLocked;
            });
            if (!isLocked) {
                await new Promise((resolve) => setTimeout(resolve, 1000));
            }
        }
        await kysely.destroy();
    }
    startWorker(name) {
        console.log(`Starting ${name} worker`);
        const basePath = dirname(import.meta.filename);
        const workerFile = join(basePath, 'workers', `${name}.js`);
        let anyWorker;
        let kill;
        if (name === ImmichWorker.Api) {
            const worker = fork(workerFile, [], {
                execArgv: process.execArgv.map((arg) => (arg.startsWith('--inspect') ? '--inspect=0.0.0.0:9231' : arg)),
            });
            kill = (signal) => void worker.kill(signal);
            anyWorker = worker;
        }
        else {
            const worker = new Worker(workerFile);
            kill = async () => void (await worker.terminate());
            anyWorker = worker;
        }
        anyWorker.on('error', (error) => this.onError(name, error));
        anyWorker.on('exit', (exitCode) => this.onExit(name, exitCode));
        this.workers[name] = { kill };
    }
    onError(name, error) {
        console.error(`${name} worker error: ${error}, stack: ${error.stack}`);
    }
    onExit(name, exitCode) {
        if (exitCode === ExitCode.AppRestart || this.restarting) {
            this.restarting = true;
            console.info(`${name} worker shutdown for restart`);
            delete this.workers[name];
            if (Object.keys(this.workers).length === 0) {
                void this.bootstrap();
                this.restarting = false;
            }
            return;
        }
        delete this.workers[name];
        if (exitCode !== 0) {
            console.error(`${name} worker exited with code ${exitCode}`);
            if (Object.hasOwn(this.workers, ImmichWorker.Api) && name !== ImmichWorker.Api) {
                console.error('Killing api process');
                void this.workers[ImmichWorker.Api].kill('SIGTERM');
            }
        }
        process.exit(exitCode);
    }
}
async function main() {
    const immichApp = process.argv[2];
    if (immichApp) {
        process.argv.splice(2, 1);
    }
    if (immichApp === 'immich-admin') {
        process.title = 'immich_admin_cli';
        process.env.IMMICH_LOG_LEVEL = LogLevel.Warn;
        const { ImmichAdminModule } = await import('./app.module.js');
        return CommandFactory.run(ImmichAdminModule);
    }
    if (immichApp === 'immich' || immichApp === 'microservices') {
        console.error(`Using "start.sh ${immichApp}" has been deprecated. See https://github.com/immich-app/immich/releases/tag/v1.118.0 for more information.`);
        process.exit(1);
    }
    if (immichApp) {
        console.error(`Unknown command: "${immichApp}"`);
        process.exit(1);
    }
    process.title = 'immich';
    void new Workers().bootstrap();
}
void main();
//# sourceMappingURL=main.js.map
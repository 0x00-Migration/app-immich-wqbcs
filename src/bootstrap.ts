/**
 * 首启引导：数据目录、PG 集群初始化、角色与库、扩展。
 *
 * 幂等：每步都可重复执行；只有 PG_VERSION 不存在时才 initdb。
 * 所有路径来自 paths.ts，所有连接走 unix socket。
 */
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { DatabaseConfig } from './config.ts';
import { paths } from './paths.ts';

const pgBin = (name: string): string => join(paths.vendor, 'pg/usr/lib/postgresql/14/bin', name);

const pgEnv = (): Record<string, string> => ({
  LD_LIBRARY_PATH: join(paths.vendor, 'pg/usr/lib/x86_64-linux-gnu'),
  LD_PRELOAD: join(paths.vendor, 'pg/libpgpathshim.so'),
  PG_SHIM_ROOT: join(paths.vendor, 'pg'),
});

interface RunResult {
  code: number;
  stdout: string;
  stderr: string;
}

async function run(command: string, args: string[]): Promise<RunResult> {
  const proc = Bun.spawn([command, ...args], {
    env: { ...process.env, ...pgEnv() },
    stdout: 'pipe',
    stderr: 'pipe',
  });
  const [stdout, stderr] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
  ]);
  return { code: await proc.exited, stdout, stderr };
}

/** 建好数据目录结构。写操作只发生在应用数据目录内。 */
export function ensureDataDirs(): void {
  for (const dir of [
    paths.data,
    paths.logs,
    paths.sockets,
    paths.media,
    paths.upload,
    paths.pgRun,
    paths.runtime,
  ]) {
    mkdirSync(dir, { recursive: true });
  }
}

/** 首次启动才 initdb；已初始化则直接返回 false */
export async function ensureCluster(): Promise<boolean> {
  if (existsSync(join(paths.pgData, 'PG_VERSION'))) return false;
  const res = await run(pgBin('initdb'), [
    '-D',
    paths.pgData,
    '-U',
    'postgres',
    '--auth=trust',
    '--no-sync',
    '-E',
    'UTF8',
  ]);
  if (res.code !== 0) throw new Error(`initdb 失败：${res.stderr || res.stdout}`);
  return true;
}

function psqlArgs(db: DatabaseConfig, database: string, sql: string): string[] {
  return [
    '-h',
    paths.sockets,
    '-p',
    String(db.port),
    '-U',
    'postgres',
    '-d',
    database,
    '-v',
    'ON_ERROR_STOP=1',
    '-tAc',
    sql,
  ];
}

/** PG 已就绪后：建角色、建库、装扩展。全部幂等。 */
export async function ensureDatabase(db: DatabaseConfig): Promise<void> {
  const exec = async (database: string, sql: string): Promise<string> => {
    const res = await run(pgBin('psql'), psqlArgs(db, database, sql));
    if (res.code !== 0) throw new Error(`psql 失败（${database}）：${res.stderr.trim()}`);
    return res.stdout.trim();
  };

  // Immich 的迁移脚本会自行 CREATE EXTENSION（earthdistance/cube/vchord…），
  // 官方部署同样要求该账号是超级用户，否则迁移直接失败。
  await exec(
    'postgres',
    `DO $$ BEGIN
       IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${db.user}') THEN
         EXECUTE format('CREATE ROLE %I LOGIN SUPERUSER PASSWORD %L', '${db.user}', '${db.password}');
       ELSE
         EXECUTE format('ALTER ROLE %I LOGIN SUPERUSER', '${db.user}');
       END IF;
     END $$`,
  );

  const hasDb = await exec('postgres', `SELECT 1 FROM pg_database WHERE datname = '${db.database}'`);
  if (hasDb !== '1') {
    await exec('postgres', `CREATE DATABASE ${db.database} OWNER ${db.user}`);
  }

  // vchord 依赖 pgvector 的 vector，先 vector 后 vchord
  await exec(db.database, 'CREATE EXTENSION IF NOT EXISTS vector CASCADE');
  await exec(db.database, 'CREATE EXTENSION IF NOT EXISTS vchord CASCADE');
  await exec(db.database, `GRANT ALL ON SCHEMA public TO ${db.user}`);
}

export async function bootstrap(): Promise<void> {
  ensureDataDirs();
  const fresh = await ensureCluster();
  console.log(`[immich] PG 集群${fresh ? '已初始化' : '已存在'}`);
}

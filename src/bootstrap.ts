/**
 * 首启引导：数据目录、PG 集群初始化、角色与库、扩展。
 *
 * 幂等：每步都可重复执行；只有 PG_VERSION 不存在时才 initdb。
 * 所有路径来自 paths.ts，所有连接走 unix socket。
 */
import {
  accessSync,
  chmodSync,
  constants,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  unlinkSync,
} from 'node:fs';
import { join } from 'node:path';
import type { DatabaseConfig } from './config.ts';
import { paths } from './paths.ts';

const pgBin = (name: string): string => join(paths.vendor, 'pg/usr/lib/postgresql/14/bin', name);

const pgEnv = (): Record<string, string> => ({
  // 动态库依赖由二进制自带的 RPATH 解决（tools/patch-rpath.sh），这里不设 LD_LIBRARY_PATH：
  // initdb 会 fork /bin/sh，污染性的环境变量会让系统 shell 加载到随包的 readline。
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

/**
 * 修好随包可执行位的文件：归档（tar/zip）与某些复制流程会丢 755，
 * 一旦丢位，PG 起不来、ffmpeg 打不开、exiftool 直接 EACCES。
 * 与其依赖打包流程正确，不如每次启动把这几处对齐成 0755——幂等且代价极低。
 */
export function ensureExecutables(): number {
  const targets: string[] = [];
  const addTree = (dir: string): void => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isFile()) targets.push(join(dir, entry.name));
    }
  };

  addTree(join(paths.vendor, 'pg/usr/lib/postgresql/14/bin'));
  addTree(join(paths.vendor, 'valkey/usr/local/bin'));
  addTree(join(paths.vendor, 'ffmpeg'));
  // upstream 的 node_modules 里也躺着要 exec 的东西（exiftool 的 perl 脚本），
  // 少一个可执行位，缩略图任务就会一直 EACCES 重试，页面看着像卡住。
  addTree(join(paths.upstream, 'server/node_modules/exiftool-vendored.pl/bin'));
  addTree(join(paths.upstream, 'server/node_modules/exiftool-vendored/bin'));
  targets.push(
    join(paths.vendor, 'ffmpeg/ffmpeg'),
    join(paths.vendor, 'ffmpeg/ffprobe'),
    join(paths.upstream, 'server/node_modules/exiftool-vendored.pl/bin/exiftool'),
  );

  let fixed = 0;
  const blocked: string[] = [];
  for (const file of targets) {
    if (!existsSync(file)) continue;
    if (canExecute(file)) continue;
    try {
      chmodSync(file, 0o755);
      fixed += 1;
    } catch {
      // bundle 归安装者所有且只读时改不了权限位。这时不该让整个应用崩掉：
      // 记下来，能不能跑交给真正用到它的服务去报错，用户至少能看到一句人话。
      blocked.push(file);
    }
  }
  if (blocked.length > 0) {
    console.warn(
      `[immich] ${blocked.length} 个随包二进制没有可执行位，且当前用户无权修改（安装目录只读或属主不是运行用户）。` +
        `请用安装用户执行一次：chmod -R a+rX <安装目录>/backend，并 chmod -R a+x <安装目录>/backend/vendor ` +
        `<安装目录>/backend/upstream/server/node_modules/exiftool-vendored.pl/bin；首个受影响文件：${blocked[0]}`,
    );
  }
  return fixed;
}

/** 当前用户能不能真的执行它（比只看权限位可靠：还要过 owner/group 与 noexec 挂载） */
function canExecute(file: string): boolean {
  try {
    accessSync(file, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

/**
 * 清掉上次被强杀留下的 postmaster.pid。
 *
 * PG 只认锁文件里的 PID，不认"这个进程还在不在"：上一次是被 SIGKILL 或者整机掉电带走的，
 * 锁文件还在、PID 又被别的进程复用，下一次启动就会直接 `lock file "postmaster.pid" already exists`
 * 退出，用户看到的是"应用启动失败"，而数据其实完好。这里按"PID 是否真的属于本数据目录的
 * postgres"来判断，不成立就删锁文件，让 PG 正常起来。
 */
export function clearStalePgLock(): boolean {
  const lock = join(paths.pgData, 'postmaster.pid');
  if (!existsSync(lock)) return false;
  // 非 Linux（开发机的 Windows/macOS）没有 /proc，且 PG 本来也跑不起来，不做判断
  if (!existsSync('/proc')) return false;

  let alive: boolean;
  try {
    const pid = Number(readFileSync(lock, 'utf8').split('\n')[0]?.trim());
    if (!Number.isInteger(pid) || pid <= 0) {
      alive = false;
    } else {
      const cmdline = readFileSync(`/proc/${pid}/cmdline`, 'utf8');
      alive = cmdline.includes('postgres') && cmdline.includes(paths.pgData);
    }
  } catch {
    // 进程不存在（读不到 /proc/<pid>）或锁文件读不出来，都按残留处理
    alive = false;
  }

  if (alive) return false;
  unlinkSync(lock);
  console.log('[immich] 已清理残留的 postmaster.pid（上次进程已不在）');
  return true;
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
  const fixed = ensureExecutables();
  if (fixed > 0) console.log(`[immich] 已补回 ${fixed} 个文件的可执行位`);
  const fresh = await ensureCluster();
  console.log(`[immich] PG 集群${fresh ? '已初始化' : '已存在'}`);
  clearStalePgLock();
}

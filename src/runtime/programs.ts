/**
 * 每个随包服务的启动参数与就绪判据。加一个服务只改这里，不动 supervisor。
 */
import { createConnection, createServer } from 'node:net';
import { join } from 'node:path';
import { paths } from '../paths.ts';
import type { ServiceSpec } from './supervisor.ts';

/** 取一个 127.0.0.1 上的空闲端口：绑 0 让内核分配，读到端口后立即释放 */
export function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (addr === null || typeof addr === 'string') {
        server.close();
        reject(new Error('无法分配本地端口'));
        return;
      }
      const { port } = addr;
      server.close(() => resolve(port));
    });
  });
}

/** 轮询 TCP 上的一句 PING，收到 PONG 即视为就绪 */
function valkeyReady(port: number): () => Promise<boolean> {
  return () =>
    new Promise<boolean>((resolve) => {
      const socket = createConnection({ host: '127.0.0.1', port });
      const finish = (ok: boolean): void => {
        socket.destroy();
        resolve(ok);
      };
      socket.setTimeout(1_500);
      socket.once('connect', () => socket.write('PING\r\n'));
      socket.once('data', (buf) => finish(buf.toString('utf8').startsWith('+PONG')));
      socket.once('timeout', () => finish(false));
      socket.once('error', () => finish(false));
    });
}

/** HTTP 探活：Immich 的 /api/server/ping 会返回 pong */
function httpReady(port: number, path: string): () => Promise<boolean> {
  return async () => {
    try {
      const res = await fetch(`http://127.0.0.1:${port}${path}`, { signal: AbortSignal.timeout(2_000) });
      return res.ok;
    } catch {
      return false;
    }
  };
}

export interface ProgramOptions {
  readonly pgPort: number;
  readonly cachePort: number;
  readonly immichPort: number;
}

const pgBin = (name: string): string => join(paths.vendor, 'pg/usr/lib/postgresql/14/bin', name);

export function postgresSpec(port: number): ServiceSpec {
  return {
    name: 'postgres',
    command: pgBin('postgres'),
    args: [
      '-D',
      paths.pgData,
      '-k',
      paths.sockets,
      '-c',
      'listen_addresses=',
      '-c',
      `port=${port}`,
      // vchord 必须在预载列表里，否则 CREATE EXTENSION 直接失败
      '-c',
      'shared_preload_libraries=vchord.so',
      // 单机小库，压内存占用，给 NestJS 让路
      '-c',
      'shared_buffers=128MB',
      '-c',
      'max_connections=40',
    ],
    cwd: paths.data,
    // 依赖库由二进制自带 RPATH 解决（tools/patch-rpath.sh），不设 LD_LIBRARY_PATH
    env: {
      LD_PRELOAD: join(paths.vendor, 'pg/libpgpathshim.so'),
      PG_SHIM_ROOT: join(paths.vendor, 'pg'),
    },
    // 用随包的 pg_isready 走 socket 探测，比猜 sleep 可靠
    ready: async () => {
      const proc = Bun.spawn([pgBin('pg_isready'), '-h', paths.sockets, '-p', String(port), '-q']);
      return (await proc.exited) === 0;
    },
    readyTimeoutMs: 120_000,
  };
}

export function valkeySpec(port: number): ServiceSpec {
  return {
    name: 'valkey',
    command: join(paths.vendor, 'valkey/usr/local/bin/valkey-server'),
    args: [
      '--port',
      String(port),
      '--bind',
      '127.0.0.1',
      '--dir',
      paths.data,
      '--save',
      '60 1',
      '--appendonly',
      'no',
      '--maxmemory-policy',
      'noeviction',
    ],
    cwd: paths.data,
    ready: valkeyReady(port),
    readyTimeoutMs: 30_000,
  };
}

export function immichSpec(port: number, env: Record<string, string>, nodeBinary: string): ServiceSpec {
  return {
    name: 'immich-server',
    command: nodeBinary,
    args: [join(paths.upstream, 'server/dist/main.js')],
    cwd: join(paths.upstream, 'server'),
    env,
    ready: httpReady(port, '/api/server/ping'),
    // 首次启动要跑完上游全部迁移（空库最慢：真机 TCG 实测 3–10 分钟，慢机器上更久），
    // 这里给足 30 分钟。这个值只在"多久算卡死"时用到，机器快的时候几十秒就就绪，
    // 并不会因此变慢；反过来给太紧会把一个正在正常跑迁移的进程当成失败杀掉。
    readyTimeoutMs: 1_800_000,
  };
}

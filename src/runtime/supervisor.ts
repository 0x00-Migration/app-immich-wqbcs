/**
 * 子进程编排：启动、就绪探测、崩溃退避重启、优雅关停、日志归集。
 *
 * 设计约束（来自平台规则）：
 * - 后端不对外开 TCP；随包服务只用 AF_UNIX socket 或 127.0.0.1 上的启动时随机端口。
 * - 运行时结束后端整个进程组，所以子进程必须与后端同组（不做 detached）。
 * - 任何服务起不来都要能在页面上说明，不能静默白屏：状态机暴露给 HTTP 层。
 */
import { type ChildProcess, spawn } from 'node:child_process';
import { createWriteStream, mkdirSync, renameSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { paths } from '../paths.ts';

/** 单个日志文件的上限：超过就滚成 `.1`（只留一份旧的），避免长跑把磁盘写满 */
const LOG_MAX_BYTES = 16 * 1024 * 1024;

function rotateLog(file: string): void {
  try {
    if (statSync(file).size < LOG_MAX_BYTES) return;
    renameSync(file, `${file}.1`);
  } catch {
    // 文件不存在或没有权限：都不影响启动，交给 createWriteStream 去决定
  }
}

export type ServiceState = 'idle' | 'starting' | 'ready' | 'restarting' | 'failed' | 'stopped';

export interface ServiceSpec {
  /** 服务名，同时作为日志文件名 */
  readonly name: string;
  /** 可执行文件绝对路径 */
  readonly command: string;
  readonly args: readonly string[];
  readonly cwd?: string;
  readonly env?: Readonly<Record<string, string>>;
  /** 就绪探测；抛错或返回 false 视为未就绪 */
  readonly ready: () => Promise<boolean>;
  /** 就绪探测的轮询上限，超时即判定启动失败 */
  readonly readyTimeoutMs?: number;
  /** 崩溃后最多重启次数 */
  readonly maxRestarts?: number;
}

export interface ServiceStatus {
  readonly name: string;
  readonly state: ServiceState;
  readonly restarts: number;
  readonly lastError: string | null;
  readonly pid: number | null;
}

interface ServiceRuntime {
  spec: ServiceSpec;
  child: ChildProcess | null;
  state: ServiceState;
  restarts: number;
  lastError: string | null;
  stopping: boolean;
  timer: NodeJS.Timeout | null;
  /** 本次 spawn 是首启（有人 await 结果），失败要直接抛出，不走后台重试 */
  initial: boolean;
  /** 上次进入 ready 的时刻，用来把"稳定运行后的偶发崩溃"和"启动即崩"区分开 */
  readyAt: number | null;
}

const DEFAULT_READY_TIMEOUT_MS = 90_000;
const DEFAULT_MAX_RESTARTS = 5;
const BACKOFF_BASE_MS = 1_000;
const BACKOFF_CAP_MS = 16_000;
/** 稳定运行超过这个时长后再崩溃，重启预算清零——否则长跑进程偶发崩几次就再也起不来 */
const STABLE_WINDOW_MS = 60_000;

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export class Supervisor {
  readonly #services = new Map<string, ServiceRuntime>();
  #setupError: Error | null = null;
  #shuttingDown = false;

  constructor(specs: readonly ServiceSpec[]) {
    // 建日志目录会写数据目录：权限不对时在这里抛，HTTP 服务还没起来，用户只会看到进程退出。
    // 所以先记账，等 start() 再抛——那时状态页已经把原因写在页面上了。
    try {
      mkdirSync(paths.logs, { recursive: true });
      this.#setupError = null;
    } catch (err) {
      this.#setupError = err instanceof Error ? err : new Error(String(err));
    }
    for (const spec of specs) {
      this.#services.set(spec.name, {
        spec,
        child: null,
        state: 'idle',
        restarts: 0,
        lastError: null,
        stopping: false,
        timer: null,
        initial: false,
        readyAt: null,
      });
    }
  }

  status(): ServiceStatus[] {
    return [...this.#services.values()].map((svc) => ({
      name: svc.spec.name,
      state: svc.state,
      restarts: svc.restarts,
      lastError: svc.lastError,
      pid: svc.child?.pid ?? null,
    }));
  }

  isReady(name: string): boolean {
    return this.#services.get(name)?.state === 'ready';
  }

  /** 启动单个服务并等待就绪；失败抛出带服务名的错误 */
  async start(name: string): Promise<void> {
    if (this.#setupError) throw this.#setupError;
    const svc = this.#require(name);
    svc.initial = true;
    try {
      await this.#spawnAndWait(svc);
    } finally {
      svc.initial = false;
    }
  }

  /** 按给定顺序串行启动 */
  async startAll(order: readonly string[]): Promise<void> {
    for (const name of order) {
      await this.start(name);
    }
  }

  /** 优雅关停：并发发信号，等待退出，超时强杀 */
  async stopAll(timeoutMs = 15_000): Promise<void> {
    this.#shuttingDown = true;
    const runtimes = [...this.#services.values()].reverse();
    for (const svc of runtimes) {
      svc.stopping = true;
      if (svc.timer) {
        clearTimeout(svc.timer);
        svc.timer = null;
      }
    }
    await Promise.all(runtimes.map((svc) => this.#terminate(svc, timeoutMs)));
    for (const svc of runtimes) {
      svc.state = 'stopped';
    }
  }

  #require(name: string): ServiceRuntime {
    const svc = this.#services.get(name);
    if (!svc) throw new Error(`未注册的服务：${name}`);
    return svc;
  }

  async #spawnAndWait(svc: ServiceRuntime): Promise<void> {
    svc.state = 'starting';
    const logFile = join(paths.logs, `${svc.spec.name}.log`);
    rotateLog(logFile);
    const out = createWriteStream(logFile, { flags: 'a' });

    const child = spawn(svc.spec.command, [...svc.spec.args], {
      cwd: svc.spec.cwd ?? paths.data,
      env: { ...process.env, ...svc.spec.env },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    svc.child = child;

    child.stdout?.pipe(out, { end: false });
    child.stderr?.pipe(out, { end: false });

    child.on('exit', (code, signal) => {
      out.end();
      svc.child = null;
      if (svc.stopping || this.#shuttingDown) return;
      svc.lastError = `${svc.spec.name} 退出：code=${code ?? '-'} signal=${signal ?? '-'}`;
      // 首启失败由 await 方抛出并显示在状态页，不要再并行开一条后台重启链
      if (!svc.initial) void this.#scheduleRestart(svc);
    });

    child.on('error', (err) => {
      svc.lastError = `${svc.spec.name} 启动失败：${err.message}`;
    });

    const deadline = Date.now() + (svc.spec.readyTimeoutMs ?? DEFAULT_READY_TIMEOUT_MS);
    const startedAt = Date.now();
    let nextNotice = startedAt + 30_000;
    while (Date.now() < deadline) {
      if (svc.child === null) {
        throw new Error(svc.lastError ?? `${svc.spec.name} 未能启动`);
      }
      try {
        if (await svc.spec.ready()) {
          svc.state = 'ready';
          svc.lastError = null;
          svc.readyAt = Date.now();
          return;
        }
      } catch {
        // 未就绪，继续轮询
      }
      // 慢机器上首启可能要好几分钟，日志里要有心跳，否则看起来像卡死
      if (Date.now() >= nextNotice) {
        nextNotice += 30_000;
        console.log(
          `[immich] 等待 ${svc.spec.name} 就绪，已 ${Math.round((Date.now() - startedAt) / 1000)}s`,
        );
      }
      await sleep(400);
    }

    svc.state = 'failed';
    svc.lastError = `${svc.spec.name} 在 ${Math.round((svc.spec.readyTimeoutMs ?? DEFAULT_READY_TIMEOUT_MS) / 1000)}s 内未就绪`;
    await this.#terminate(svc, 5_000);
    throw new Error(svc.lastError);
  }

  async #scheduleRestart(svc: ServiceRuntime): Promise<void> {
    const max = svc.spec.maxRestarts ?? DEFAULT_MAX_RESTARTS;
    // 上一轮稳定跑够了，说明不是启动期问题，把预算还回去
    if (svc.readyAt !== null && Date.now() - svc.readyAt >= STABLE_WINDOW_MS) {
      svc.restarts = 0;
    }
    if (svc.restarts >= max) {
      svc.state = 'failed';
      svc.lastError = `${svc.lastError ?? svc.spec.name}（已重启 ${svc.restarts} 次，放弃）`;
      return;
    }
    svc.restarts += 1;
    svc.state = 'restarting';
    const delay = Math.min(BACKOFF_BASE_MS * 2 ** (svc.restarts - 1), BACKOFF_CAP_MS);
    svc.timer = setTimeout(() => {
      svc.timer = null;
      if (this.#shuttingDown) return;
      void this.#spawnAndWait(svc).catch((err: unknown) => {
        svc.lastError = err instanceof Error ? err.message : String(err);
      });
    }, delay);
  }

  async #terminate(svc: ServiceRuntime, timeoutMs: number): Promise<void> {
    const child = svc.child;
    if (!child || child.exitCode !== null) return;
    const exited = new Promise<void>((resolve) => child.once('exit', () => resolve()));
    child.kill('SIGTERM');
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, timeoutMs));
    await Promise.race([exited, timeout]);
    if (child.exitCode === null) {
      child.kill('SIGKILL');
      await exited;
    }
  }
}

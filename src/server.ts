/**
 * 后端入口：编排随包服务，把页面统一反代到同源的 /api，并托管前端构建产物。
 *
 * 平台约束：后端只对外暴露一个 HTTP 入口，页面用同源 fetch('/api/...')；
 * 内部服务一律走 AF_UNIX socket 或 127.0.0.1 上的随机端口。
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ServerWebSocket } from 'bun';
import { bootstrap, ensureDatabase } from './bootstrap.ts';
import { cacheConfig, databaseConfig, immichConfig } from './config.ts';
import { ACTION_NAMES } from './page/action-names.ts';
import { paths } from './paths.ts';
import { ensureNodeBinary } from './runtime/node-runtime.ts';
import { freePort, immichSpec, postgresSpec, valkeySpec } from './runtime/programs.ts';
import { Supervisor } from './runtime/supervisor.ts';

const boot = {
  phase: 'starting' as 'starting' | 'ready' | 'failed',
  detail: '正在初始化数据库',
};

const webRoot = join(paths.upstream, 'web/build');

/**
 * 找页面动作脚本的真实位置。
 *
 * 开发态是 `src/page/actions.js`；`acdev build` 按 `backend.files` 的原相对路径放进
 * `backend/` 时是 `backend/src/page/actions.js`。两种都可能，还有一层"打散目录"的极端情况，
 * 所以按候选顺序找第一个存在的，找不到就如实报缺——不猜、不静默降级成空脚本。
 */
function actionScriptPath(): string | null {
  const candidates = [
    join(import.meta.dir, 'page/actions.js'),
    join(import.meta.dir, 'src/page/actions.js'),
    join(import.meta.dir, '..', 'src/page/actions.js'),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

/** 注入到首页的页面动作脚本：让总管能在应用内直接读写图库 */
const ACTION_SCRIPT = '<script type="module" src="/__dopame/actions.js"></script>';

/** 未就绪时给出一张能看懂的页面，而不是白屏 */
function statusPage(supervisor: Supervisor): Response {
  const rows = supervisor
    .status()
    .map(
      (s) =>
        `<tr><td>${s.name}</td><td class="${s.state}">${s.state}</td><td>${s.pid ?? '-'}</td><td>${
          s.lastError ?? ''
        }</td></tr>`,
    )
    .join('');
  const html = `<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta http-equiv="refresh" content="5"><title>Immich 正在启动</title>
<style>body{font:15px/1.6 system-ui,sans-serif;margin:0;padding:32px;background:#f7f7f9;color:#1b1b1f}
h1{font-size:20px;margin:0 0 8px}table{border-collapse:collapse;margin-top:16px;font-size:14px}
td,th{padding:6px 12px;border-bottom:1px solid #e3e3e8;text-align:left}
.ready{color:#0a7a35}.failed{color:#b3261e}.restarting,.starting{color:#8a5a00}</style></head>
<body><h1>Immich 正在启动</h1><p>${boot.detail}</p>
<table><tr><th>服务</th><th>状态</th><th>PID</th><th>错误</th></tr>${rows}</table>
<p style="margin-top:16px;color:#666">如果长时间停在这里，请查看应用数据目录下的 <code>logs/</code>。</p></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' }, status: 503 });
}

/** 同源反代：请求体与响应体双向流式转发 */
async function proxy(request: Request, port: number): Promise<Response> {
  const url = new URL(request.url);
  const target = new URL(url.pathname + url.search, `http://127.0.0.1:${port}`);
  const headers = new Headers(request.headers);
  // Bun 的 fetch 会自动解压响应体，若让上游压缩，转发出去的字节已是明文，
  // 却还带着 content-encoding: br，浏览器会直接解压失败。所以要求上游别压。
  headers.set('accept-encoding', 'identity');
  headers.delete('host');

  const init: RequestInit = { method: request.method, headers, redirect: 'manual' };
  if (request.method !== 'GET' && request.method !== 'HEAD') init.body = request.body;

  const res = await fetch(target, init);
  const outHeaders = new Headers(res.headers);
  outHeaders.delete('content-encoding');
  outHeaders.delete('content-length');
  outHeaders.delete('transfer-encoding');
  // 上游把绝对地址写进 Location 时改回同源相对路径
  const loc = outHeaders.get('location');
  if (loc?.startsWith(`http://127.0.0.1:${port}`)) {
    outHeaders.set('location', loc.slice(`http://127.0.0.1:${port}`.length) || '/');
  }
  return new Response(res.body, { status: res.status, headers: outHeaders });
}

/** 前端静态资源：命中文件直接返回，其余交给 SPA 的 index.html */
async function serveStatic(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const rel = decodeURIComponent(url.pathname);

  // 页面动作脚本：由本层提供，与上游产物分开，升级上游不会被覆盖
  if (rel === '/__dopame/actions.js') {
    const found = actionScriptPath();
    const script = found ? Bun.file(found) : null;
    if (script && (await script.exists())) {
      return new Response(script, {
        headers: { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-cache' },
      });
    }
    return new Response('// actions 未打包', {
      headers: { 'content-type': 'text/javascript; charset=utf-8' },
    });
  }

  const candidate = join(webRoot, rel);
  if (!candidate.startsWith(webRoot)) return new Response('forbidden', { status: 403 });

  const file = Bun.file(candidate);
  if (await file.exists()) return new Response(file);

  // Immich 的 index.html 无条件引用了这两个"用户自定义"文件，产物里本来就没有它们。
  // 不兜底的话每次打开页面都会在控制台留下两条 404，看着像坏了；给个空实现即可。
  const optional: Record<string, [string, string]> = {
    '/custom.css': ['text/css; charset=utf-8', '/* 自定义样式（本应用未使用）*/\n'],
    '/custom.js': ['text/javascript; charset=utf-8', '// 自定义脚本（本应用未使用）\n'],
  };
  const placeholder = optional[rel];
  if (placeholder) {
    return new Response(placeholder[1], {
      headers: { 'content-type': placeholder[0], 'cache-control': 'no-cache' },
    });
  }

  // 带扩展名的是静态资源请求：找不到就 404。否则把 index.html 当 JS/CSS 返回，
  // 浏览器会拿 HTML 去解析脚本，报出难懂的语法错，缓存也会被写脏。
  if (/\.[a-z0-9]{1,8}$/i.test(rel)) return new Response('not found', { status: 404 });

  const indexPath = join(webRoot, 'index.html');
  const index = Bun.file(indexPath);
  if (await index.exists()) {
    const html = await index.text();
    if (html.includes('</body>')) {
      return new Response(html.replace('</body>', `${ACTION_SCRIPT}</body>`), {
        headers: { 'content-type': 'text/html; charset=utf-8' },
      });
    }
    return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  return new Response('前端产物缺失：upstream/web/build', { status: 500 });
}

/**
 * 启动时核对页面动作脚本：声明的每个动作都必须在 `src/page/actions.js` 里注册处理器，
 * 否则总管调用会落到 no_handler。这里只做核对与日志，不改变脚本内容。
 */
async function checkActions(): Promise<void> {
  const found = actionScriptPath();
  if (!found) {
    console.warn('[immich] 页面动作脚本缺失：page/actions.js');
    return;
  }
  const script = Bun.file(found);
  const text = await script.text();
  const missing = ACTION_NAMES.filter((name) => !text.includes(name));
  if (missing.length > 0) {
    console.warn(`[immich] 以下动作没有实现：${missing.join(', ')}`);
    return;
  }
  console.log(`[immich] 页面动作已就绪：${ACTION_NAMES.length} 个（${ACTION_NAMES.join(', ')}）`);
}

/**
 * WebSocket 透传：Immich 的前端用 `/api/socket`（socket.io）推任务进度与在线状态。
 * 只做 HTTP 反代的话页面能开，但会一直显示"连接断开"、缩略图处理完也不会自己冒出来，
 * 所以这里把升级请求接住，再连到内部 Immich 端口，双向搬字节。
 */
interface SocketData {
  readonly path: string;
  readonly cookie: string | null;
  upstream: WebSocket | null;
  queued: (string | Uint8Array)[];
}

function websocketHandlers(immichPort: number) {
  return {
    open(ws: ServerWebSocket<SocketData>): void {
      const url = `ws://127.0.0.1:${immichPort}${ws.data.path}`;
      const headers: Record<string, string> = {};
      if (ws.data.cookie) headers.cookie = ws.data.cookie;
      const upstream = new WebSocket(url, { headers } as never);
      ws.data.upstream = upstream;

      upstream.addEventListener('open', () => {
        for (const message of ws.data.queued.splice(0)) upstream.send(message as never);
      });
      upstream.addEventListener('message', (event: MessageEvent) => {
        const data = typeof event.data === 'string' ? event.data : new Uint8Array(event.data as ArrayBuffer);
        ws.send(data as never);
      });
      upstream.addEventListener('close', () => {
        try {
          ws.close();
        } catch {
          // 已经关了
        }
      });
      upstream.addEventListener('error', () => {
        try {
          ws.close();
        } catch {
          // 已经关了
        }
      });
    },
    message(ws: ServerWebSocket<SocketData>, message: string | Uint8Array): void {
      const upstream = ws.data.upstream;
      if (upstream && upstream.readyState === WebSocket.OPEN) upstream.send(message as never);
      else ws.data.queued.push(message);
    },
    close(ws: ServerWebSocket<SocketData>): void {
      ws.data.upstream?.close();
      ws.data.upstream = null;
    },
  };
}

async function main(): Promise<void> {
  await checkActions();

  const pgPort = await freePort();
  const cachePort = await freePort();
  const immichPort = await freePort();

  const db = databaseConfig(pgPort);
  const cache = cacheConfig(cachePort);
  const immich = immichConfig(db, cache, immichPort);

  // 解 Node 运行时这一步会写数据目录，权限不对时必然失败。把它安排在 HTTP 服务起来
  // 之前会让用户面对"进程退出、什么都没有"；所以这里先记账，等服务起来后再抛，
  // 让状态页把真实原因写出来。
  let nodeBinary = '';
  let nodeError: unknown = null;
  try {
    nodeBinary = await ensureNodeBinary();
  } catch (err) {
    nodeError = err;
  }
  const started = new Supervisor([
    postgresSpec(pgPort),
    valkeySpec(cachePort),
    immichSpec(immichPort, immich.env, nodeBinary),
  ]);

  const server = Bun.serve({
    // 本地联调可固定端口；平台上交给运行时分配（0 = 内核选）
    port: Number(process.env.APP_PORT ?? 0),
    idleTimeout: 120,
    websocket: websocketHandlers(immichPort),
    fetch: async (request, srv) => {
      const url = new URL(request.url);
      const { pathname } = url;
      // Immich 的实时通道（socket.io，路径 /api/socket.io）与普通接口共用 /api 前缀，
      // 区别只在 Upgrade 头：升级请求要交给 websocket 处理器，否则连接会被 400 掉。
      if (request.headers.get('upgrade')?.toLowerCase() === 'websocket') {
        if (!pathname.startsWith('/api/')) return new Response('not found', { status: 404 });
        if (boot.phase !== 'ready') return statusPage(started);
        const data: SocketData = {
          path: `${pathname}${url.search}`,
          cookie: request.headers.get('cookie'),
          upstream: null,
          queued: [],
        };
        if (srv.upgrade(request, { data })) return undefined;
        return new Response('websocket upgrade failed', { status: 400 });
      }
      if (pathname.startsWith('/api/')) {
        if (boot.phase !== 'ready') return statusPage(started);
        return proxy(request, immichPort);
      }
      if (boot.phase === 'failed') return statusPage(started);
      return serveStatic(request);
    },
  });

  void (async () => {
    try {
      if (nodeError) throw nodeError;
      await bootstrap();
      await started.start('postgres');
      await ensureDatabase(db);
      await started.start('valkey');
      await started.start('immich-server');
      boot.phase = 'ready';
      boot.detail = '已就绪';
      console.log(`[immich] 就绪，监听 ${server.port}，数据目录 ${paths.data}`);
    } catch (err) {
      boot.phase = 'failed';
      boot.detail = err instanceof Error ? err.message : String(err);
      console.error(`[immich] 启动失败：${boot.detail}`);
      for (const s of started.status()) console.error(`  ${s.name}: ${s.state} ${s.lastError ?? ''}`);
    }
  })();

  const shutdown = async (): Promise<void> => {
    await started.stopAll();
    server.stop();
    process.exit(0);
  };
  process.on('SIGTERM', () => void shutdown());
  process.on('SIGINT', () => void shutdown());

  console.log(`[immich] 后端已监听 ${server.port}`);
}

void main();

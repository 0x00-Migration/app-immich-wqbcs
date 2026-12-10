var __esm = (fn, res, err) => () => {
  if (fn)
    try {
      res = fn(fn = 0);
    } catch (e) {
      err = [e];
    }
  if (err)
    throw err[0];
  return res;
};

// src/paths.ts
import { existsSync } from "node:fs";
import { join } from "node:path";
var bundleRoot, dataRoot, paths;
var init_paths = __esm(() => {
  bundleRoot = [import.meta.dir, join(import.meta.dir, "..")].find((candidate) => existsSync(join(candidate, "vendor"))) ?? join(import.meta.dir, ".."), dataRoot = process.cwd(), paths = {
    data: dataRoot,
    logs: join(dataRoot, "logs"),
    sockets: process.env.ACDE_APP_SOCKETS ?? join(dataRoot, "sockets"),
    pgData: join(dataRoot, "pg"),
    pgRun: join(dataRoot, "pg-run"),
    media: join(dataRoot, "media"),
    upload: join(dataRoot, "upload"),
    runtime: join(dataRoot, "runtime"),
    vendor: join(bundleRoot, "vendor"),
    upstream: join(bundleRoot, "upstream"),
    buildData: join(bundleRoot, "vendor/build-data"),
    ffmpegBin: join(bundleRoot, "vendor/ffmpeg"),
    syslibs: join(bundleRoot, "vendor/syslibs")
  };
});

// src/bootstrap.ts
import {
  accessSync,
  chmodSync,
  constants,
  existsSync as existsSync2,
  mkdirSync,
  readdirSync,
  readFileSync,
  unlinkSync
} from "node:fs";
import { join as join2 } from "node:path";
async function run(command, args) {
  let proc = Bun.spawn([command, ...args], {
    env: { ...process.env, ...pgEnv() },
    stdout: "pipe",
    stderr: "pipe"
  }), [stdout, stderr] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text()
  ]);
  return { code: await proc.exited, stdout, stderr };
}
function ensureDataDirs() {
  for (let dir of [
    paths.data,
    paths.logs,
    paths.sockets,
    paths.media,
    paths.upload,
    paths.pgRun,
    paths.runtime
  ])
    mkdirSync(dir, { recursive: !0 });
}
function ensureExecutables() {
  let targets = [], addTree = (dir) => {
    if (!existsSync2(dir))
      return;
    for (let entry of readdirSync(dir, { withFileTypes: !0 }))
      if (entry.isFile())
        targets.push(join2(dir, entry.name));
  };
  addTree(join2(paths.vendor, "pg/usr/lib/postgresql/14/bin")), addTree(join2(paths.vendor, "valkey/usr/local/bin")), addTree(join2(paths.vendor, "ffmpeg")), addTree(join2(paths.upstream, "server/node_modules/exiftool-vendored.pl/bin")), addTree(join2(paths.upstream, "server/node_modules/exiftool-vendored/bin")), targets.push(join2(paths.vendor, "ffmpeg/ffmpeg"), join2(paths.vendor, "ffmpeg/ffprobe"), join2(paths.upstream, "server/node_modules/exiftool-vendored.pl/bin/exiftool"));
  let fixed = 0, blocked = [];
  for (let file of targets) {
    if (!existsSync2(file))
      continue;
    if (canExecute(file))
      continue;
    try {
      chmodSync(file, 493), fixed += 1;
    } catch {
      blocked.push(file);
    }
  }
  if (blocked.length > 0)
    console.warn(`[immich] ${blocked.length} 个随包二进制没有可执行位，且当前用户无权修改（安装目录只读或属主不是运行用户）。` + "请用安装用户执行一次：chmod -R a+rX <安装目录>/backend，并 chmod -R a+x <安装目录>/backend/vendor " + `<安装目录>/backend/upstream/server/node_modules/exiftool-vendored.pl/bin；首个受影响文件：${blocked[0]}`);
  return fixed;
}
function canExecute(file) {
  try {
    return accessSync(file, constants.X_OK), !0;
  } catch {
    return !1;
  }
}
function clearStalePgLock() {
  let lock = join2(paths.pgData, "postmaster.pid");
  if (!existsSync2(lock))
    return !1;
  if (!existsSync2("/proc"))
    return !1;
  let alive;
  try {
    let pid = Number(readFileSync(lock, "utf8").split(`
`)[0]?.trim());
    if (!Number.isInteger(pid) || pid <= 0)
      alive = !1;
    else {
      let cmdline = readFileSync(`/proc/${pid}/cmdline`, "utf8");
      alive = cmdline.includes("postgres") && cmdline.includes(paths.pgData);
    }
  } catch {
    alive = !1;
  }
  if (alive)
    return !1;
  return unlinkSync(lock), console.log("[immich] 已清理残留的 postmaster.pid（上次进程已不在）"), !0;
}
async function ensureCluster() {
  if (existsSync2(join2(paths.pgData, "PG_VERSION")))
    return !1;
  let res = await run(pgBin("initdb"), [
    "-D",
    paths.pgData,
    "-U",
    "postgres",
    "--auth=trust",
    "--no-sync",
    "-E",
    "UTF8"
  ]);
  if (res.code !== 0)
    throw Error(`initdb 失败：${res.stderr || res.stdout}`);
  return !0;
}
function psqlArgs(db, database, sql) {
  return [
    "-h",
    paths.sockets,
    "-p",
    String(db.port),
    "-U",
    "postgres",
    "-d",
    database,
    "-v",
    "ON_ERROR_STOP=1",
    "-tAc",
    sql
  ];
}
async function ensureDatabase(db) {
  let exec = async (database, sql) => {
    let res = await run(pgBin("psql"), psqlArgs(db, database, sql));
    if (res.code !== 0)
      throw Error(`psql 失败（${database}）：${res.stderr.trim()}`);
    return res.stdout.trim();
  };
  if (await exec("postgres", `DO $$ BEGIN
       IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${db.user}') THEN
         EXECUTE format('CREATE ROLE %I LOGIN SUPERUSER PASSWORD %L', '${db.user}', '${db.password}');
       ELSE
         EXECUTE format('ALTER ROLE %I LOGIN SUPERUSER', '${db.user}');
       END IF;
     END $$`), await exec("postgres", `SELECT 1 FROM pg_database WHERE datname = '${db.database}'`) !== "1")
    await exec("postgres", `CREATE DATABASE ${db.database} OWNER ${db.user}`);
  await exec(db.database, "CREATE EXTENSION IF NOT EXISTS vector CASCADE"), await exec(db.database, "CREATE EXTENSION IF NOT EXISTS vchord CASCADE"), await exec(db.database, `GRANT ALL ON SCHEMA public TO ${db.user}`);
}
async function bootstrap() {
  ensureDataDirs();
  let fixed = ensureExecutables();
  if (fixed > 0)
    console.log(`[immich] 已补回 ${fixed} 个文件的可执行位`);
  let fresh = await ensureCluster();
  console.log(`[immich] PG 集群${fresh ? "已初始化" : "已存在"}`), clearStalePgLock();
}
var pgBin = (name) => join2(paths.vendor, "pg/usr/lib/postgresql/14/bin", name), pgEnv = () => ({
  LD_PRELOAD: join2(paths.vendor, "pg/libpgpathshim.so"),
  PG_SHIM_ROOT: join2(paths.vendor, "pg")
});
var init_bootstrap = __esm(() => {
  init_paths();
});

// src/config.ts
function databaseConfig(port) {
  return {
    port,
    socketDir: paths.sockets,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    url: `postgres://${DB_USER}:${DB_PASSWORD}@/${DB_NAME}?host=${encodeURIComponent(paths.sockets)}&port=${port}`
  };
}
function cacheConfig(port) {
  return {
    port,
    host: "127.0.0.1",
    url: `redis://127.0.0.1:${port}`
  };
}
function immichConfig(db, cache, port) {
  return {
    port,
    env: {
      NODE_ENV: "production",
      IMMICH_PORT: String(port),
      IMMICH_HOST: "127.0.0.1",
      IMMICH_MEDIA_LOCATION: paths.media,
      IMMICH_UPLOAD_LOCATION: paths.upload,
      DB_URL: db.url,
      DB_VECTOR_EXTENSION: "vectorchord",
      REDIS_URL: cache.url,
      REDIS_HOSTNAME: cache.host,
      REDIS_PORT: String(cache.port),
      IMMICH_MACHINE_LEARNING_ENABLED: "false",
      IMMICH_MACHINE_LEARNING_URL: "",
      IMMICH_BUILD_DATA: paths.buildData,
      PATH: `${paths.ffmpegBin}:${process.env.PATH ?? "/usr/local/bin:/usr/bin:/bin"}`,
      FFMPEG_PATH: `${paths.ffmpegBin}/ffmpeg`,
      FFPROBE_PATH: `${paths.ffmpegBin}/ffprobe`,
      LD_LIBRARY_PATH: paths.syslibs,
      IMMICH_TRUSTED_PROXIES: "127.0.0.1"
    }
  };
}
var DB_USER = "immich", DB_NAME = "immich", DB_PASSWORD = "immich";
var init_config = __esm(() => {
  init_paths();
});

// src/page/action-names.ts
var ACTION_NAMES;
var init_action_names = __esm(() => {
  ACTION_NAMES = [
    "library_summary",
    "find_assets",
    "create_album",
    "share_album",
    "upload_from_url"
  ];
});

// src/runtime/node-runtime.ts
import { chmodSync as chmodSync2, existsSync as existsSync3, mkdirSync as mkdirSync2, statSync as statSync2 } from "node:fs";
import { join as join3 } from "node:path";
async function ensureNodeBinary() {
  let plain = join3(paths.vendor, "node/bin/node");
  if (existsSync3(plain))
    return plain;
  if (!existsSync3(gzPath))
    throw Error(`缺少 Node 运行时：${gzPath} 不存在`);
  mkdirSync2(paths.runtime, { recursive: !0 });
  let gzSize = statSync2(gzPath).size;
  if (existsSync3(target) && statSync2(target).size > gzSize)
    return target;
  let packed = await Bun.file(gzPath).arrayBuffer(), raw = Bun.gunzipSync(new Uint8Array(packed));
  return await Bun.write(target, raw), chmodSync2(target, 493), console.log(`[immich] 已解出 Node 运行时 ${(raw.byteLength / 1024 / 1024).toFixed(0)}MB → ${target}`), target;
}
var gzPath, target;
var init_node_runtime = __esm(() => {
  init_paths();
  gzPath = join3(paths.vendor, "node/bin/node.gz"), target = join3(paths.runtime, "node");
});

// src/runtime/programs.ts
import { createConnection, createServer } from "node:net";
import { join as join4 } from "node:path";
function freePort() {
  return new Promise((resolve, reject) => {
    let server = createServer();
    server.once("error", reject), server.listen(0, "127.0.0.1", () => {
      let addr = server.address();
      if (addr === null || typeof addr === "string") {
        server.close(), reject(Error("无法分配本地端口"));
        return;
      }
      let { port } = addr;
      server.close(() => resolve(port));
    });
  });
}
function valkeyReady(port) {
  return () => new Promise((resolve) => {
    let socket = createConnection({ host: "127.0.0.1", port }), finish = (ok) => {
      socket.destroy(), resolve(ok);
    };
    socket.setTimeout(1500), socket.once("connect", () => socket.write(`PING\r
`)), socket.once("data", (buf) => finish(buf.toString("utf8").startsWith("+PONG"))), socket.once("timeout", () => finish(!1)), socket.once("error", () => finish(!1));
  });
}
function httpReady(port, path) {
  return async () => {
    try {
      return (await fetch(`http://127.0.0.1:${port}${path}`, { signal: AbortSignal.timeout(2000) })).ok;
    } catch {
      return !1;
    }
  };
}
function postgresSpec(port) {
  return {
    name: "postgres",
    command: pgBin2("postgres"),
    args: [
      "-D",
      paths.pgData,
      "-k",
      paths.sockets,
      "-c",
      "listen_addresses=",
      "-c",
      `port=${port}`,
      "-c",
      "shared_preload_libraries=vchord.so",
      "-c",
      "shared_buffers=128MB",
      "-c",
      "max_connections=40"
    ],
    cwd: paths.data,
    env: {
      LD_PRELOAD: join4(paths.vendor, "pg/libpgpathshim.so"),
      PG_SHIM_ROOT: join4(paths.vendor, "pg")
    },
    ready: async () => await Bun.spawn([pgBin2("pg_isready"), "-h", paths.sockets, "-p", String(port), "-q"]).exited === 0,
    readyTimeoutMs: 120000
  };
}
function valkeySpec(port) {
  return {
    name: "valkey",
    command: join4(paths.vendor, "valkey/usr/local/bin/valkey-server"),
    args: [
      "--port",
      String(port),
      "--bind",
      "127.0.0.1",
      "--dir",
      paths.data,
      "--save",
      "60 1",
      "--appendonly",
      "no",
      "--maxmemory-policy",
      "noeviction"
    ],
    cwd: paths.data,
    ready: valkeyReady(port),
    readyTimeoutMs: 30000
  };
}
function immichSpec(port, env, nodeBinary) {
  return {
    name: "immich-server",
    command: nodeBinary,
    args: [join4(paths.upstream, "server/dist/main.js")],
    cwd: join4(paths.upstream, "server"),
    env,
    ready: httpReady(port, "/api/server/ping"),
    readyTimeoutMs: 1800000
  };
}
var pgBin2 = (name) => join4(paths.vendor, "pg/usr/lib/postgresql/14/bin", name);
var init_programs = __esm(() => {
  init_paths();
});

// src/runtime/supervisor.ts
import { spawn } from "node:child_process";
import { createWriteStream, mkdirSync as mkdirSync3, renameSync, statSync as statSync3 } from "node:fs";
import { join as join5 } from "node:path";
function rotateLog(file) {
  try {
    if (statSync3(file).size < LOG_MAX_BYTES)
      return;
    renameSync(file, `${file}.1`);
  } catch {}
}

class Supervisor {
  #services = /* @__PURE__ */ new Map;
  #shuttingDown = !1;
  constructor(specs) {
    mkdirSync3(paths.logs, { recursive: !0 });
    for (let spec of specs)
      this.#services.set(spec.name, {
        spec,
        child: null,
        state: "idle",
        restarts: 0,
        lastError: null,
        stopping: !1,
        timer: null,
        initial: !1,
        readyAt: null
      });
  }
  status() {
    return [...this.#services.values()].map((svc) => ({
      name: svc.spec.name,
      state: svc.state,
      restarts: svc.restarts,
      lastError: svc.lastError,
      pid: svc.child?.pid ?? null
    }));
  }
  isReady(name) {
    return this.#services.get(name)?.state === "ready";
  }
  async start(name) {
    let svc = this.#require(name);
    svc.initial = !0;
    try {
      await this.#spawnAndWait(svc);
    } finally {
      svc.initial = !1;
    }
  }
  async startAll(order) {
    for (let name of order)
      await this.start(name);
  }
  async stopAll(timeoutMs = 15000) {
    this.#shuttingDown = !0;
    let runtimes = [...this.#services.values()].reverse();
    for (let svc of runtimes)
      if (svc.stopping = !0, svc.timer)
        clearTimeout(svc.timer), svc.timer = null;
    await Promise.all(runtimes.map((svc) => this.#terminate(svc, timeoutMs)));
    for (let svc of runtimes)
      svc.state = "stopped";
  }
  #require(name) {
    let svc = this.#services.get(name);
    if (!svc)
      throw Error(`未注册的服务：${name}`);
    return svc;
  }
  async#spawnAndWait(svc) {
    svc.state = "starting";
    let logFile = join5(paths.logs, `${svc.spec.name}.log`);
    rotateLog(logFile);
    let out = createWriteStream(logFile, { flags: "a" }), child = spawn(svc.spec.command, [...svc.spec.args], {
      cwd: svc.spec.cwd ?? paths.data,
      env: { ...process.env, ...svc.spec.env },
      stdio: ["ignore", "pipe", "pipe"]
    });
    svc.child = child, child.stdout?.pipe(out, { end: !1 }), child.stderr?.pipe(out, { end: !1 }), child.on("exit", (code, signal) => {
      if (out.end(), svc.child = null, svc.stopping || this.#shuttingDown)
        return;
      if (svc.lastError = `${svc.spec.name} 退出：code=${code ?? "-"} signal=${signal ?? "-"}`, !svc.initial)
        this.#scheduleRestart(svc);
    }), child.on("error", (err) => {
      svc.lastError = `${svc.spec.name} 启动失败：${err.message}`;
    });
    let deadline = Date.now() + (svc.spec.readyTimeoutMs ?? DEFAULT_READY_TIMEOUT_MS), startedAt = Date.now(), nextNotice = startedAt + 30000;
    while (Date.now() < deadline) {
      if (svc.child === null)
        throw Error(svc.lastError ?? `${svc.spec.name} 未能启动`);
      try {
        if (await svc.spec.ready()) {
          svc.state = "ready", svc.lastError = null, svc.readyAt = Date.now();
          return;
        }
      } catch {}
      if (Date.now() >= nextNotice)
        nextNotice += 30000, console.log(`[immich] 等待 ${svc.spec.name} 就绪，已 ${Math.round((Date.now() - startedAt) / 1000)}s`);
      await sleep(400);
    }
    throw svc.state = "failed", svc.lastError = `${svc.spec.name} 在 ${Math.round((svc.spec.readyTimeoutMs ?? DEFAULT_READY_TIMEOUT_MS) / 1000)}s 内未就绪`, await this.#terminate(svc, 5000), Error(svc.lastError);
  }
  async#scheduleRestart(svc) {
    let max = svc.spec.maxRestarts ?? DEFAULT_MAX_RESTARTS;
    if (svc.readyAt !== null && Date.now() - svc.readyAt >= STABLE_WINDOW_MS)
      svc.restarts = 0;
    if (svc.restarts >= max) {
      svc.state = "failed", svc.lastError = `${svc.lastError ?? svc.spec.name}（已重启 ${svc.restarts} 次，放弃）`;
      return;
    }
    svc.restarts += 1, svc.state = "restarting";
    let delay = Math.min(BACKOFF_BASE_MS * 2 ** (svc.restarts - 1), BACKOFF_CAP_MS);
    svc.timer = setTimeout(() => {
      if (svc.timer = null, this.#shuttingDown)
        return;
      this.#spawnAndWait(svc).catch((err) => {
        svc.lastError = err instanceof Error ? err.message : String(err);
      });
    }, delay);
  }
  async#terminate(svc, timeoutMs) {
    let child = svc.child;
    if (!child || child.exitCode !== null)
      return;
    let exited = new Promise((resolve) => child.once("exit", () => resolve()));
    child.kill("SIGTERM");
    let timeout = new Promise((resolve) => setTimeout(resolve, timeoutMs));
    if (await Promise.race([exited, timeout]), child.exitCode === null)
      child.kill("SIGKILL"), await exited;
  }
}
var LOG_MAX_BYTES = 16777216, DEFAULT_READY_TIMEOUT_MS = 90000, DEFAULT_MAX_RESTARTS = 5, BACKOFF_BASE_MS = 1000, BACKOFF_CAP_MS = 16000, STABLE_WINDOW_MS = 60000, sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var init_supervisor = __esm(() => {
  init_paths();
});

// src/server.ts
import { existsSync as existsSync4 } from "node:fs";
import { join as join6 } from "node:path";
function actionScriptPath() {
  let candidates = [
    join6(import.meta.dir, "page/actions.js"),
    join6(import.meta.dir, "src/page/actions.js"),
    join6(import.meta.dir, "..", "src/page/actions.js")
  ];
  for (let candidate of candidates)
    if (existsSync4(candidate))
      return candidate;
  return null;
}
function statusPage(supervisor) {
  let rows = supervisor.status().map((s) => `<tr><td>${s.name}</td><td class="${s.state}">${s.state}</td><td>${s.pid ?? "-"}</td><td>${s.lastError ?? ""}</td></tr>`).join(""), html = `<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta http-equiv="refresh" content="5"><title>Immich 正在启动</title>
<style>body{font:15px/1.6 system-ui,sans-serif;margin:0;padding:32px;background:#f7f7f9;color:#1b1b1f}
h1{font-size:20px;margin:0 0 8px}table{border-collapse:collapse;margin-top:16px;font-size:14px}
td,th{padding:6px 12px;border-bottom:1px solid #e3e3e8;text-align:left}
.ready{color:#0a7a35}.failed{color:#b3261e}.restarting,.starting{color:#8a5a00}</style></head>
<body><h1>Immich 正在启动</h1><p>${boot.detail}</p>
<table><tr><th>服务</th><th>状态</th><th>PID</th><th>错误</th></tr>${rows}</table>
<p style="margin-top:16px;color:#666">如果长时间停在这里，请查看应用数据目录下的 <code>logs/</code>。</p></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" }, status: 503 });
}
async function proxy(request, port) {
  let url = new URL(request.url), target = new URL(url.pathname + url.search, `http://127.0.0.1:${port}`), headers = new Headers(request.headers);
  headers.set("accept-encoding", "identity"), headers.delete("host");
  let init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD")
    init.body = request.body;
  let res = await fetch(target, init), outHeaders = new Headers(res.headers);
  outHeaders.delete("content-encoding"), outHeaders.delete("content-length"), outHeaders.delete("transfer-encoding");
  let loc = outHeaders.get("location");
  if (loc?.startsWith(`http://127.0.0.1:${port}`))
    outHeaders.set("location", loc.slice(`http://127.0.0.1:${port}`.length) || "/");
  return new Response(res.body, { status: res.status, headers: outHeaders });
}
async function serveStatic(request) {
  let url = new URL(request.url), rel = decodeURIComponent(url.pathname);
  if (rel === "/__dopame/actions.js") {
    let found = actionScriptPath(), script = found ? Bun.file(found) : null;
    if (script && await script.exists())
      return new Response(script, {
        headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" }
      });
    return new Response("// actions 未打包", {
      headers: { "content-type": "text/javascript; charset=utf-8" }
    });
  }
  let candidate = join6(webRoot, rel);
  if (!candidate.startsWith(webRoot))
    return new Response("forbidden", { status: 403 });
  let file = Bun.file(candidate);
  if (await file.exists())
    return new Response(file);
  let placeholder = {
    "/custom.css": ["text/css; charset=utf-8", `/* 自定义样式（本应用未使用）*/
`],
    "/custom.js": ["text/javascript; charset=utf-8", `// 自定义脚本（本应用未使用）
`]
  }[rel];
  if (placeholder)
    return new Response(placeholder[1], {
      headers: { "content-type": placeholder[0], "cache-control": "no-cache" }
    });
  if (/\.[a-z0-9]{1,8}$/i.test(rel))
    return new Response("not found", { status: 404 });
  let indexPath = join6(webRoot, "index.html"), index = Bun.file(indexPath);
  if (await index.exists()) {
    let html = await index.text();
    if (html.includes("</body>"))
      return new Response(html.replace("</body>", `${ACTION_SCRIPT}</body>`), {
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
  }
  return new Response("前端产物缺失：upstream/web/build", { status: 500 });
}
async function checkActions() {
  let found = actionScriptPath();
  if (!found) {
    console.warn("[immich] 页面动作脚本缺失：page/actions.js");
    return;
  }
  let text = await Bun.file(found).text(), missing = ACTION_NAMES.filter((name) => !text.includes(name));
  if (missing.length > 0) {
    console.warn(`[immich] 以下动作没有实现：${missing.join(", ")}`);
    return;
  }
  console.log(`[immich] 页面动作已就绪：${ACTION_NAMES.length} 个（${ACTION_NAMES.join(", ")}）`);
}
function websocketHandlers(immichPort) {
  return {
    open(ws) {
      let url = `ws://127.0.0.1:${immichPort}${ws.data.path}`, headers = {};
      if (ws.data.cookie)
        headers.cookie = ws.data.cookie;
      let upstream = new WebSocket(url, { headers });
      ws.data.upstream = upstream, upstream.addEventListener("open", () => {
        for (let message of ws.data.queued.splice(0))
          upstream.send(message);
      }), upstream.addEventListener("message", (event) => {
        let data = typeof event.data === "string" ? event.data : new Uint8Array(event.data);
        ws.send(data);
      }), upstream.addEventListener("close", () => {
        try {
          ws.close();
        } catch {}
      }), upstream.addEventListener("error", () => {
        try {
          ws.close();
        } catch {}
      });
    },
    message(ws, message) {
      let upstream = ws.data.upstream;
      if (upstream && upstream.readyState === WebSocket.OPEN)
        upstream.send(message);
      else
        ws.data.queued.push(message);
    },
    close(ws) {
      ws.data.upstream?.close(), ws.data.upstream = null;
    }
  };
}
async function main() {
  await checkActions();
  let pgPort = await freePort(), cachePort = await freePort(), immichPort = await freePort(), db = databaseConfig(pgPort), cache = cacheConfig(cachePort), immich = immichConfig(db, cache, immichPort), nodeBinary = await ensureNodeBinary(), started = new Supervisor([
    postgresSpec(pgPort),
    valkeySpec(cachePort),
    immichSpec(immichPort, immich.env, nodeBinary)
  ]), server = Bun.serve({
    port: Number(process.env.APP_PORT ?? 0),
    idleTimeout: 120,
    websocket: websocketHandlers(immichPort),
    fetch: async (request, srv) => {
      let url = new URL(request.url), { pathname } = url;
      if (request.headers.get("upgrade")?.toLowerCase() === "websocket") {
        if (!pathname.startsWith("/api/"))
          return new Response("not found", { status: 404 });
        if (boot.phase !== "ready")
          return statusPage(started);
        let data = {
          path: `${pathname}${url.search}`,
          cookie: request.headers.get("cookie"),
          upstream: null,
          queued: []
        };
        if (srv.upgrade(request, { data }))
          return;
        return new Response("websocket upgrade failed", { status: 400 });
      }
      if (pathname.startsWith("/api/")) {
        if (boot.phase !== "ready")
          return statusPage(started);
        return proxy(request, immichPort);
      }
      if (boot.phase === "failed")
        return statusPage(started);
      return serveStatic(request);
    }
  });
  (async () => {
    try {
      await bootstrap(), await started.start("postgres"), await ensureDatabase(db), await started.start("valkey"), await started.start("immich-server"), boot.phase = "ready", boot.detail = "已就绪", console.log(`[immich] 就绪，监听 ${server.port}，数据目录 ${paths.data}`);
    } catch (err) {
      boot.phase = "failed", boot.detail = err instanceof Error ? err.message : String(err), console.error(`[immich] 启动失败：${boot.detail}`);
      for (let s of started.status())
        console.error(`  ${s.name}: ${s.state} ${s.lastError ?? ""}`);
    }
  })();
  let shutdown = async () => {
    await started.stopAll(), server.stop(), process.exit(0);
  };
  process.on("SIGTERM", () => void shutdown()), process.on("SIGINT", () => void shutdown()), console.log(`[immich] 后端已监听 ${server.port}`);
}
var boot, webRoot, ACTION_SCRIPT = '<script type="module" src="/__dopame/actions.js"></script>';
var init_server = __esm(() => {
  init_bootstrap();
  init_config();
  init_action_names();
  init_paths();
  init_node_runtime();
  init_programs();
  init_supervisor();
  boot = {
    phase: "starting",
    detail: "正在初始化数据库"
  }, webRoot = join6(paths.upstream, "web/build");
  main();
});

// acde-server:acde-server.mjs
var app = await Promise.resolve().then(() => (init_server(), {})), main2 = void 0, acde_server_default = main2, serve = globalThis[Symbol.for("acde.serve")];
if (typeof serve === "function" && main2 && typeof main2.fetch === "function")
  serve(main2);
export {
  acde_server_default as default
};

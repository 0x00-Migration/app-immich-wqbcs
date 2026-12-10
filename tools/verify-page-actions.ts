/**
 * 手动验证「总管能调用」这个加分项：把 src/page/actions.js 放进一个模拟宿主里真跑一遍。
 *
 * 页面动作平时跑在浏览器里，靠 `acde:actions` 注册、靠同源 Cookie 说话。这里用 bun
 * 造一个等价的最小宿主：先真登录拿 Cookie，再劫持 fetch 给同源请求补上 Cookie，
 * 然后把五个动作按真实参数逐个调用，断言返回 `{ ok: true }`。
 *
 * 用法（应用已经在跑）：
 *   BASE=http://127.0.0.1:2305 bun tools/verify-page-actions.ts
 * 可选：EMAIL / PASSWORD（默认用冒烟脚本里那个管理员）。
 */

const BASE = (process.env.BASE ?? 'http://127.0.0.1:18080').replace(/\/$/, '');
const EMAIL = process.env.EMAIL ?? 'admin@immich.local';
const PASSWORD = process.env.PASSWORD ?? 'immich-admin-2026';
const FRIEND = process.env.FRIEND ?? 'friend@immich.local';

const nativeFetch = globalThis.fetch;
let cookie = '';

/** 同源请求自动带 Cookie——浏览器里本来就这个行为，模拟宿主必须补上，否则第一个请求就 401。 */
globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
  const raw = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  const absolute = raw.startsWith('/') ? `${BASE}${raw}` : raw;
  if (!absolute.startsWith(BASE)) return nativeFetch(input, init);
  const headers = new Headers(init.headers ?? {});
  if (cookie) headers.set('cookie', cookie);
  return nativeFetch(absolute, { ...init, headers });
}) as typeof fetch;

const handlers = new Map<string, (args: unknown, call?: unknown) => Promise<unknown>>();
(globalThis as Record<string, unknown>).acde = {
  actions: { handle: (name: string, fn: never) => handlers.set(name, fn) },
};

async function login(): Promise<void> {
  const res = await nativeFetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  if (!res.ok) throw new Error(`登录失败：HTTP ${res.status}`);
  const jar = res.headers.getSetCookie();
  cookie = jar.map((one) => one.split(';')[0]).join('; ');
  if (!cookie) throw new Error('登录成功但没拿到 Cookie');
}

type Outcome = { ok?: boolean; output?: unknown; error?: { code: string; message: string } };

async function main(): Promise<void> {
  await login();
  await import(new URL('../src/page/actions.js', import.meta.url).href);

  if (handlers.size === 0) throw new Error('动作没注册上：actions.js 没有调用 handle()');
  console.log(`已注册 ${handlers.size} 个动作：${[...handlers.keys()].join(', ')}`);

  const progress: string[] = [];
  const call = { progress: (pct: number, text: string) => progress.push(`${pct}% ${text}`) };

  const results: { name: string; ok: boolean; note: string }[] = [];
  const run = async (name: string, args: unknown): Promise<Outcome> => {
    const fn = handlers.get(name);
    if (!fn) throw new Error(`动作缺失：${name}`);
    const started = Date.now();
    const out = (await fn(args, call)) as Outcome;
    const ms = Date.now() - started;
    const ok = out.ok === true;
    results.push({ name, ok, note: ok ? `${ms}ms ${JSON.stringify(out.output).slice(0, 120)}` : `失败 ${JSON.stringify(out.error)}` });
    console.log(`${ok ? '✓' : '✗'} ${name} — ${ok ? `${ms}ms` : JSON.stringify(out.error)}`);
    return out;
  };

  const summary = await run('library_summary', {});
  const found = await run('find_assets', { limit: 5 });

  const assets = (found.output as { items?: { id: string; type: string }[] } | undefined)?.items ?? [];
  const photo = assets.find((a) => a.type === 'IMAGE') ?? assets[0];
  const total = Number((summary.output as { total?: number } | undefined)?.total ?? assets.length);
  if (!photo && total > 0) throw new Error('图库里有资产，但 find_assets 没返回任何一条');

  const albumName = `总管动作验证 ${new Date().toISOString().slice(0, 16)}`;
  const created = await run('create_album', { name: albumName, assetIds: photo ? [photo.id] : [] });
  await run('share_album', { albumName, email: FRIEND });

  // 借库里已有的原图当"网络地址"：upload_from_url 的下载走的是页面同源请求，
  // 和用户在页面里贴一个外链是同一条代码路径。
  if (photo) {
    await run('upload_from_url', {
      url: `${BASE}/api/assets/${photo.id}/original`,
      fileName: 'from-url.jpg',
      takenAt: '2024-06-01T10:20:30.000Z',
    });
  }

  const albumId = (created.output as { id?: string } | undefined)?.id;
  if (albumId) {
    const check = await nativeFetch(`${BASE}/api/albums/${albumId}`, { headers: { cookie } });
    const album = (await check.json()) as { albumName?: string; assetCount?: number; albumUsers?: unknown[] };
    console.log(`相册回读：${album.albumName}，${album.assetCount} 项，成员 ${album.albumUsers?.length ?? 0} 个`);
  }
  if (progress.length > 0) console.log(`进度回调：${progress.join(' → ')}`);

  const failed = results.filter((r) => !r.ok);
  console.log(failed.length === 0 ? `\n${results.length}/${results.length} 个动作真跑通过` : `\n${failed.length} 个动作失败`);
  process.exit(failed.length === 0 ? 0 : 1);
}

await main();
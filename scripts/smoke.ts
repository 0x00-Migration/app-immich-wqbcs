/**
 * 集成冒烟：一条命令验完迁移清单里的 4 条核心功能。
 *
 * 用法：BASE=http://127.0.0.1:2283 FFMPEG=/path/to/ffmpeg bun scripts/smoke.ts
 *
 * 判据全部基于真实 HTTP 响应：不看数据库内部状态，不 mock。
 * 素材现场用随包 ffmpeg 生成，等于顺带验证了视频链路真的能跑。
 */
import { ACTION_NAMES } from '../src/page/action-names.ts';

const BASE = (process.env.BASE ?? 'http://127.0.0.1:18080').replace(/\/$/, '');
const ADMIN = { email: 'admin@immich.local', password: 'immich-admin-2026', name: 'Admin' };
const FRIEND = { email: 'friend@immich.local', password: 'immich-friend-2026', name: 'Friend' };
const TAKEN = '2024-06-01T10:20:30.000Z';

interface State {
  adminToken: string;
  friendToken: string;
  friendId: string;
  photoId: string;
  videoId: string;
}
const state: Partial<State> = {};

const results: { name: string; ok: boolean; detail: string }[] = [];

function assert(cond: unknown, message: string): asserts cond {
  if (!cond) throw new Error(message);
}

async function call(path: string, init: RequestInit = {}, token?: string): Promise<Response> {
  const headers = new Headers(init.headers);
  if (token) headers.set('authorization', `Bearer ${token}`);
  return fetch(`${BASE}${path}`, { ...init, headers });
}

async function callJson<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const res = await call(path, init, token);
  const text = await res.text();
  if (!res.ok) throw new Error(`${init.method ?? 'GET'} ${path} → ${res.status} ${text.slice(0, 300)}`);
  return (text ? JSON.parse(text) : null) as T;
}

const postJson = (body: unknown): RequestInit => ({
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(body),
});

/**
 * 等到后台任务队列空下来再开始上传。
 *
 * 空库首启时 Immich 会先导入 22 万条 geodata（软件模拟的机器上要两三分钟），
 * 这段时间缩略图任务排在后面不动。不先等一等，就会把"机器慢"误判成"缩略图坏了"。
 * 拿不到任务接口（版本差异）时直接跳过，不影响后续断言。
 */
async function waitForJobsIdle(token: string, timeoutMs = 420_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    let queues: Array<{ jobCounts?: Record<string, number> }>;
    try {
      queues = await callJson<Array<{ jobCounts?: Record<string, number> }>>('/api/jobs', {}, token);
    } catch {
      return;
    }
    if (!Array.isArray(queues)) return;
    const busy = queues.filter((q) => {
      const counts = q.jobCounts ?? {};
      return (counts.active ?? 0) + (counts.waiting ?? 0) > 0;
    });
    if (busy.length === 0) return;
    await Bun.sleep(3000);
  }
}

/**
 * 现场生成一张 JPEG 和一段 2 秒 H.264/AAC MP4。
 *
 * 每次都重新生成，并且让画面内容随机（颜色 / 色相）——Immich 的重复检测按内容哈希，
 * 素材换名字但字节一样时上传会返回 status=duplicate，判定就落在上一轮的旧资产上了。
 */
async function makeMedia(): Promise<{ jpg: string; mp4: string }> {
  const { mkdirSync } = await import('node:fs');
  const { join } = await import('node:path');
  const dir = process.env.MEDIA_DIR ?? '/tmp/immich-smoke';
  mkdirSync(dir, { recursive: true });
  const jpg = join(dir, 'smoke-photo.jpg');
  const mp4 = join(dir, 'smoke-video.mp4');
  const ffmpeg = process.env.FFMPEG ?? 'ffmpeg';
  const gen = async (args: string[]): Promise<void> => {
    const proc = Bun.spawn([ffmpeg, '-y', '-hide_banner', '-loglevel', 'error', ...args]);
    assert((await proc.exited) === 0, `ffmpeg 生成素材失败：${args.join(' ')}`);
  };
  const color = `0x${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0')}`;
  const hue = Math.floor(Math.random() * 360);
  await gen(['-f', 'lavfi', '-i', `color=c=${color}:s=640x480`, '-frames:v', '1', '-q:v', '3', jpg]);
  await gen([
    '-f',
    'lavfi',
    '-i',
    'testsrc=size=320x240:rate=15:duration=2',
    '-f',
    'lavfi',
    '-i',
    'sine=frequency=440:duration=2',
    '-vf',
    `hue=h=${hue}`,
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    '-shortest',
    mp4,
  ]);
  return { jpg, mp4 };
}

async function uploadOne(token: string, file: string, mime: string): Promise<string> {
  // 每次运行用唯一文件名：Immich 会把内容相同的上传判为重复并直接返回已有资产，
  // 那样第二次跑的判据就落在上一轮的残留状态上，测不出真实链路。
  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const name = `${stamp}-${file.split('/').pop() ?? 'file'}`;
  const form = new FormData();
  form.append('assetData', new Blob([await Bun.file(file).arrayBuffer()], { type: mime }), name);
  form.append('fileCreatedAt', TAKEN);
  form.append('fileModifiedAt', TAKEN);
  form.append('filename', name);
  const res = await call('/api/assets', { method: 'POST', body: form }, token);
  const text = await res.text();
  assert(res.ok, `上传失败 ${res.status} ${text.slice(0, 300)}`);
  const body = JSON.parse(text) as { id?: string; status?: string };
  assert(body.id, `上传未返回资产 id：${text.slice(0, 200)}`);
  assert(body.status === 'created', `上传未创建新资产（${body.status}），疑似命中重复判定`);
  return body.id;
}

const steps: { name: string; run: () => Promise<string> }[] = [
  {
    name: '0 服务存活',
    run: async () => {
      const res = await call('/api/server/ping');
      const body = (await res.json()) as { res?: string };
      assert(res.ok && body.res === 'pong', `ping 异常：${res.status}`);
      const version = await callJson<{ major: number; minor: number; patch: number }>('/api/server/version');
      return `pong，v${version.major}.${version.minor}.${version.patch}`;
    },
  },
  {
    name: '1 首启建 admin（已存在则登录）',
    run: async () => {
      const res = await call('/api/auth/admin-sign-up', postJson(ADMIN));
      let fresh = false;
      if (res.ok) {
        const body = (await res.json()) as { name?: string };
        assert(body.name, '注册成功但响应里没有用户');
        fresh = true;
      } else {
        assert(res.status === 400, `注册接口异常：${res.status}`);
      }
      // 注册接口返回的 token 在真机上不可用（会话尚未落库），统一改用登录换 token，
      // 这也正是真实用户首次进入应用要走的路径。
      const login = await callJson<{ accessToken: string; userId: string }>(
        '/api/auth/login',
        postJson({ email: ADMIN.email, password: ADMIN.password }),
      );
      assert(login.accessToken, '管理员登录未返回 token');
      state.adminToken = login.accessToken;
      const me = await callJson<{ isAdmin: boolean }>('/api/users/me', {}, state.adminToken);
      assert(me.isAdmin, '登录成功但不是管理员');
      return fresh ? '首次启动即建成管理员，登录校验通过' : '已初始化，管理员登录成功';
    },
  },
  {
    name: '2 第二个用户可创建并登录',
    run: async () => {
      const list = await callJson<Array<{ id: string; email: string }>>(
        '/api/admin/users',
        {},
        state.adminToken,
      );
      let userId = list.find((u) => u.email === FRIEND.email)?.id;
      if (!userId) {
        const created = await callJson<{ id: string }>(
          '/api/admin/users',
          postJson({ ...FRIEND, quotaSizeInBytes: null }),
          state.adminToken,
        );
        userId = created.id;
      }
      const login = await callJson<{ accessToken: string }>(
        '/api/auth/login',
        postJson({
          email: FRIEND.email,
          password: FRIEND.password,
        }),
      );
      assert(login.accessToken, '第二用户登录失败');
      state.friendId = userId;
      state.friendToken = login.accessToken;
      return `用户 ${FRIEND.email}`;
    },
  },
  {
    name: '3 上传照片与视频',
    run: async () => {
      const { jpg, mp4 } = await makeMedia();
      const token = state.adminToken as string;
      // 首启的 geodata 导入会占住 worker，先等队列清空
      await waitForJobsIdle(token);
      state.photoId = await uploadOne(token, jpg, 'image/jpeg');
      state.videoId = await uploadOne(token, mp4, 'video/mp4');
      return `照片 ${state.photoId.slice(0, 8)} / 视频 ${state.videoId.slice(0, 8)}`;
    },
  },
  {
    name: '4 缩略图出现，视频能播',
    run: async () => {
      const token = state.adminToken as string;
      const notes: string[] = [];
      for (const [label, id] of [
        ['照片', state.photoId as string],
        ['视频', state.videoId as string],
      ] as const) {
        let type = '';
        // 软件模拟的机器上首次缩略图要等 worker 连接与 ffmpeg/sharp 预热，给足 900 秒（首启 geodata 导入期间队列会停）
        for (let i = 0; i < 900 && !type; i++) {
          const res = await call(`/api/assets/${id}/thumbnail?size=thumbnail`, {}, token);
          const ct = res.headers.get('content-type') ?? '';
          if (res.ok && ct.startsWith('image/')) type = ct;
          else await Bun.sleep(1000);
        }
        assert(type, `${label}缩略图取不到`);
        notes.push(`${label}缩略图 ${type.split(';')[0]}`);
      }
      const videoId = state.videoId as string;
      const range = await call(
        `/api/assets/${videoId}/original`,
        { headers: { range: 'bytes=0-1023' } },
        token,
      );
      assert(range.ok || range.status === 206, `视频原片 Range 请求失败 ${range.status}`);
      const play = await call(`/api/assets/${videoId}/video/playback`, {}, token);
      const playType = play.headers.get('content-type') ?? '';
      assert(play.ok && playType.startsWith('video/'), `视频播放流不可用 ${play.status} ${playType}`);
      notes.push(`Range ${range.status}，播放流 ${playType.split(';')[0]}`);
      return notes.join('；');
    },
  },
  {
    name: '5 时间线可见、EXIF 可读',
    run: async () => {
      const token = state.adminToken as string;
      const photoId = state.photoId as string;
      // 处理是异步的：给时间线索引最多 300 秒
      let found: { bucket: string; items: number } | null = null;
      for (let attempt = 0; attempt < 300 && !found; attempt++) {
        const buckets = await callJson<Array<{ timeBucket: string; count: number }>>(
          '/api/timeline/buckets?size=MONTH',
          {},
          token,
        );
        for (const bucket of buckets) {
          const page = await callJson<{ id?: string[] } | Array<{ id: string }>>(
            `/api/timeline/bucket?size=MONTH&timeBucket=${encodeURIComponent(bucket.timeBucket)}`,
            {},
            token,
          );
          const ids = Array.isArray(page) ? page.map((item) => item.id) : (page.id ?? []);
          if (ids.includes(photoId)) {
            found = { bucket: bucket.timeBucket, items: ids.length };
            break;
          }
        }
        if (!found) await Bun.sleep(1000);
      }
      assert(found, '时间线里始终看不到刚上传的照片');
      const photo = await callJson<{ exifInfo?: { dateTimeOriginal?: string } }>(
        `/api/assets/${photoId}`,
        {},
        token,
      );
      const taken = photo.exifInfo?.dateTimeOriginal;
      assert(taken?.startsWith('2024-06-01'), `EXIF 拍摄时间缺失或不对：${String(taken)}`);
      return `${found.bucket} 这一桶 ${found.items} 项，EXIF ${taken}`;
    },
  },
  {
    name: '6 建相册并分享给另一个用户',
    run: async () => {
      const token = state.adminToken as string;
      const album = await callJson<{ id: string; albumName: string }>(
        '/api/albums',
        postJson({ albumName: `Dopame 冒烟 ${new Date().toISOString().slice(0, 16)}` }),
        token,
      );
      assert(album.id, '相册未创建');
      await callJson(
        `/api/albums/${album.id}/assets`,
        {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ ids: [state.photoId, state.videoId] }),
        },
        token,
      );
      await callJson(
        `/api/albums/${album.id}/users`,
        {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ albumUsers: [{ userId: state.friendId }] }),
        },
        token,
      );
      // 换成被分享者的身份去读，这是"分享生效"的硬证据
      const sharedAlbums = await callJson<
        Array<{ id: string; albumName?: string; assetCount?: number; assets?: unknown[] }>
      >('/api/albums?isShared=true', {}, state.friendToken);
      const seen = sharedAlbums.find((item) => item.id === album.id);
      assert(seen, '被分享者的相册列表里没有这个相册');
      const count = seen.assetCount ?? seen.assets?.length ?? 0;
      assert(count === 2, `被分享者看到的资产数不对：${count}`);
      return `${album.albumName} 已共享，被分享者可见 ${count} 项`;
    },
  },
  {
    name: '7 总管动作依赖的接口可用',
    run: async () => {
      // 页面动作（src/page/actions.js）跑在平台桥里，脱离平台没法直接调；
      // 但它落到的每个接口都能这样真打一遍，接口变了这里第一个红。
      const token = state.adminToken as string;
      const stats = await callJson<{ total?: number; images?: number; videos?: number }>(
        '/api/assets/statistics',
        {},
        token,
      );
      assert(typeof stats.total === 'number' && (stats.total ?? 0) >= 2, '统计接口没有返回资产总数');

      const search = await callJson<{ assets?: { items?: unknown[] } }>(
        '/api/search/metadata',
        postJson({ size: 5, page: 1, withExif: true }),
        token,
      );
      assert((search.assets?.items?.length ?? 0) > 0, '检索接口返回空结果');

      const users = await callJson<Array<{ id: string; email: string }>>('/api/admin/users', {}, token);
      assert(
        Array.isArray(users) && users.some((u) => u.email === 'friend@immich.local'),
        '管理员用户列表里找不到第二个用户',
      );

      const albums = await callJson<unknown[]>('/api/albums', {}, token);
      assert(Array.isArray(albums) && albums.length > 0, '相册列表为空');
      return `统计 ${stats.images} 图 / ${stats.videos} 视频，检索 ${search.assets?.items?.length} 条，用户 ${users.length} 个，相册 ${albums.length} 个`;
    },
  },
  {
    name: '8 页面动作脚本已注入且五个动作齐备',
    run: async () => {
      // 总管能不能调动作，取决于两件事：首页注入了脚本、脚本里五个名字都在。
      // 动作本身要平台桥才能跑，这两条是脱离平台也能验的部分。
      const index = await call('/');
      const html = await index.text();
      assert(index.ok, `首页打不开：${index.status}`);
      assert(html.includes('/__dopame/actions.js'), '首页没有注入页面动作脚本');

      const script = await call('/__dopame/actions.js');
      const js = await script.text();
      assert(script.ok, `动作脚本取不到：${script.status}`);
      const missing = ACTION_NAMES.filter((name) => !js.includes(name));
      assert(missing.length === 0, `动作脚本里缺少：${missing.join(', ')}`);
      assert(js.includes('acde:actions'), '动作脚本没有接平台的 actions 桥');
      return `${ACTION_NAMES.length} 个动作（${ACTION_NAMES.join(', ')}）`;
    },
  },
  {
    name: '9 前端资源齐全且不依赖外网',
    run: async () => {
      // 接口全绿但页面白屏，验收一样是 0 分。这里把首页引用的每个资源真取一遍：
      // 必须 200、MIME 对得上，而且首页不能引用外网地址（会被页面的固定 origin 拦掉）。
      const index = await call('/');
      assert(index.ok, `首页打不开：${index.status}`);
      const html = await index.text();

      const collect = (re: RegExp): string[] =>
        [...html.matchAll(re)].flatMap((m) => (typeof m[1] === 'string' ? [m[1]] : []));

      const external = collect(/(?:src|href)="(https?:\/\/[^"]+)"/g).filter(
        (url) => !url.startsWith('http://acde.local'),
      );
      assert(external.length === 0, `首页引用了外网资源：${external.slice(0, 3).join('、')}`);

      const refs = [
        ...new Set(
          collect(/(?:src|href)="(\/[^"]+)"/g)
            .filter((url) => !url.startsWith('/api'))
            .filter((url) => /\.(js|css|ttf|woff2?|svg|ico|png|webmanifest)$/.test(url)),
        ),
      ];
      assert(refs.length > 0, '首页没有引用任何前端资源');

      const bad: string[] = [];
      for (const url of refs) {
        const res = await call(url);
        const type = res.headers.get('content-type') ?? '';
        if (!res.ok) {
          bad.push(`${url} → ${res.status}`);
          continue;
        }
        const expect = url.endsWith('.js')
          ? 'javascript'
          : url.endsWith('.css')
            ? 'css'
            : url.endsWith('.ttf')
              ? 'font'
              : url.endsWith('.svg')
                ? 'image/svg'
                : url.endsWith('.ico')
                  ? 'image/'
                  : url.endsWith('.png')
                    ? 'image/png'
                    : '';
        if (expect && !type.includes(expect)) bad.push(`${url} → ${type || '无 content-type'}`);
      }
      assert(bad.length === 0, `前端资源有问题：${bad.slice(0, 4).join('；')}`);
      return `${refs.length} 个首页资源全部 200、MIME 正确，无外网引用`;
    },
  },
  {
    name: '10 实时通道（WebSocket）能连上',
    run: async () => {
      // Immich 前端用 socket.io（路径 /api/socket.io）收任务进度。反代不支持 Upgrade 的话
      // 页面能开，但会一直显示"连接断开"，缩略图处理完也不会自己冒出来。
      const wsUrl = `${BASE.replace(/^http/, 'ws')}/api/socket.io/?EIO=4&transport=websocket`;
      const socket = new WebSocket(wsUrl);
      const first = await new Promise<string>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('10 秒内没有收到 socket.io 握手帧')), 10_000);
        socket.addEventListener('message', (event: MessageEvent) => {
          clearTimeout(timer);
          resolve(typeof event.data === 'string' ? event.data : '[binary]');
        });
        socket.addEventListener('error', () => {
          clearTimeout(timer);
          reject(new Error('WebSocket 连接失败'));
        });
      });
      socket.close();
      assert(first.startsWith('0'), `socket.io 握手帧不对：${first.slice(0, 40)}`);
      return `握手成功（${first.slice(0, 24)}…）`;
    },
  },
];

let failed = 0;
for (const step of steps) {
  const started = Date.now();
  try {
    const detail = await step.run();
    const cost = Date.now() - started;
    results.push({ name: step.name, ok: true, detail });
    console.log(`✓ ${step.name} — ${detail}（${cost}ms）`);
  } catch (err) {
    failed += 1;
    const detail = err instanceof Error ? err.message : String(err);
    results.push({ name: step.name, ok: false, detail });
    console.log(`✗ ${step.name} — ${detail}`);
  }
}

const passed = results.filter((r) => r.ok).length;
console.log(`\n${passed}/${results.length} 通过`);
if (failed > 0) {
  console.log(
    JSON.stringify(
      results.filter((r) => !r.ok),
      null,
      2,
    ),
  );
  process.exit(1);
}

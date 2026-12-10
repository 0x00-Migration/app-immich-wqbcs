/**
 * 页面侧动作：让总管在打开 Immich 时能直接读库、传图、建相册、分享。
 *
 * 这段代码跑在页面里，因此天然带着当前登录用户的会话 Cookie，
 * 不需要把任何凭据交给外部进程。由后端注入到 index.html 中加载。
 */

const api = async (path, init = {}) => {
  const res = await fetch(`/api${path}`, {
    credentials: 'same-origin',
    ...init,
    headers: {
      ...(init.body instanceof FormData ? {} : { 'content-type': 'application/json' }),
      ...init.headers,
    },
  });
  const type = res.headers.get('content-type') ?? '';
  const body = type.includes('application/json') ? await res.json() : await res.text();
  if (!res.ok) {
    const message = typeof body === 'string' ? body : (body?.message ?? JSON.stringify(body));
    throw Object.assign(new Error(message), { status: res.status });
  }
  return body;
};

const fail = (code, message) => ({ error: { code, message } });

/**
 * 从 URL 里猜一个安全可用的文件名。
 *
 * 直接取最后一段路径要防三件事：百分号编码坏掉会抛异常、结尾是斜杠会拿到空串、
 * 查询串会混进文件名。猜不出来就按内容给个兜底名字，保证上传一定带得上名字。
 */
const guessFileName = (rawUrl, contentType) => {
  let path = '';
  try {
    path = new URL(String(rawUrl)).pathname;
  } catch {
    path = String(rawUrl).split('?')[0];
  }
  const last = path.split('/').filter(Boolean).pop() ?? '';
  let name = last;
  try {
    name = decodeURIComponent(last);
  } catch {
    name = last;
  }
  name = name.replace(/[\\/:*?"<>|]+/g, '_').trim();
  if (name && name !== '.' && name !== '..') return name;
  if (String(contentType ?? '').startsWith('video/')) return 'upload.mp4';
  if (String(contentType ?? '').startsWith('image/')) return 'upload.jpg';
  return 'upload.bin';
};

/** 统一包装：把异常翻译成平台认识的错误结构 */
const wrap = (handler) => async (args, call) => {
  try {
    return { ok: true, output: await handler(args ?? {}, call) };
  } catch (err) {
    const status = err && typeof err === 'object' && 'status' in err ? err.status : 0;
    const message = err instanceof Error ? err.message : String(err);
    if (status === 401) return fail('unauthenticated', '请先在 Immich 里登录，再让总管操作');
    if (status === 403) return fail('forbidden', `当前账号没有权限：${message}`);
    return fail('upstream_error', message);
  }
};

const definitions = {
  library_summary: {
    description: '汇总当前账号的图库：照片与视频数量、时间跨度、相册数量。只读。',
    inputSchema: { type: 'object', properties: {} },
    handler: async () => {
      const [stats, buckets, albums] = await Promise.all([
        api('/assets/statistics'),
        api('/timeline/buckets?size=MONTH'),
        api('/albums'),
      ]);
      const months = buckets.map((b) => b.timeBucket).sort();
      return {
        photos: stats.images ?? 0,
        videos: stats.videos ?? 0,
        total: stats.total ?? 0,
        months: months.length,
        earliestMonth: months[0] ?? null,
        latestMonth: months[months.length - 1] ?? null,
        albums: albums.length,
      };
    },
  },

  find_assets: {
    description: '按文件名或拍摄时间段查照片/视频，返回资产 id、文件名与拍摄时间。只读。',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: '文件名片段，可留空' },
        takenAfter: { type: 'string', description: '起始日期，ISO 格式，如 2024-01-01' },
        takenBefore: { type: 'string', description: '结束日期，ISO 格式' },
        limit: { type: 'number', description: '返回条数，默认 20，最多 100' },
      },
    },
    handler: async (args) => {
      const limit = Math.min(Number(args.limit ?? 20), 100);
      const body = { size: limit, page: 1, withExif: true };
      if (args.query) body.originalFileName = String(args.query);
      if (args.takenAfter || args.takenBefore) {
        body.takenAfter = args.takenAfter
          ? new Date(`${args.takenAfter}T00:00:00Z`).toISOString()
          : undefined;
        body.takenBefore = args.takenBefore
          ? new Date(`${args.takenBefore}T23:59:59Z`).toISOString()
          : undefined;
      }
      const result = await api('/search/metadata', { method: 'POST', body: JSON.stringify(body) });
      const items = (result.assets?.items ?? []).map((a) => ({
        id: a.id,
        fileName: a.originalFileName,
        type: a.type,
        takenAt: a.exifInfo?.dateTimeOriginal ?? a.fileCreatedAt,
      }));
      return { count: items.length, items };
    },
  },

  create_album: {
    description: '新建相册，可把指定资产一并放进去，返回相册 id。',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: '相册名' },
        assetIds: { type: 'array', items: { type: 'string' }, description: '要放入的资产 id 列表' },
      },
      required: ['name'],
    },
    handler: async (args) => {
      const name = String(args.name ?? '').trim();
      if (!name) throw Object.assign(new Error('相册名不能为空'), { status: 400 });
      const album = await api('/albums', { method: 'POST', body: JSON.stringify({ albumName: name }) });
      const ids = Array.isArray(args.assetIds) ? args.assetIds.filter((id) => typeof id === 'string') : [];
      if (ids.length > 0) {
        await api(`/albums/${album.id}/assets`, { method: 'PUT', body: JSON.stringify({ ids }) });
      }
      return { id: album.id, name: album.albumName, assetCount: ids.length };
    },
  },

  share_album: {
    description: '把相册分享给另一个用户（按邮箱找用户），返回被分享者与相册信息。',
    inputSchema: {
      type: 'object',
      properties: {
        albumId: { type: 'string', description: '相册 id；与 albumName 二选一' },
        albumName: { type: 'string', description: '相册名；按名字找最近的一个' },
        email: { type: 'string', description: '被分享者邮箱' },
      },
      required: ['email'],
    },
    handler: async (args) => {
      const email = String(args.email ?? '')
        .trim()
        .toLowerCase();
      if (!email) throw Object.assign(new Error('邮箱不能为空'), { status: 400 });
      let albumId = args.albumId ? String(args.albumId) : '';
      if (!albumId) {
        const albums = await api('/albums');
        const wanted = args.albumName ? String(args.albumName) : '';
        // 指名了相册却找不到时必须报错：退回"随便挑一个"会把别人的照片分享错对象
        const match = wanted ? albums.find((a) => a.albumName === wanted) : (albums[0] ?? null);
        if (!match) {
          throw Object.assign(new Error(wanted ? `没有名为「${wanted}」的相册` : '当前账号还没有相册'), {
            status: 404,
          });
        }
        albumId = match.id;
      }
      const users = await api('/admin/users');
      const target = (Array.isArray(users) ? users : []).find((u) => (u.email ?? '').toLowerCase() === email);
      if (!target) throw Object.assign(new Error(`没有这个用户：${email}`), { status: 404 });
      const album = await api(`/albums/${albumId}/users`, {
        method: 'PUT',
        body: JSON.stringify({ albumUsers: [{ userId: target.id }] }),
      });
      return {
        albumId,
        albumName: album.albumName,
        sharedWith: target.email,
        members: (album.albumUsers ?? []).map((m) => m.user?.email).filter(Boolean),
      };
    },
  },

  upload_from_url: {
    description: '把网盘/网络上的图片或视频地址直接收进图库，返回新资产 id。',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', description: '可直接下载的文件地址' },
        fileName: { type: 'string', description: '保存的文件名，可留空' },
        takenAt: { type: 'string', description: '拍摄时间，ISO 格式，默认现在' },
      },
      required: ['url'],
    },
    handler: async (args, call) => {
      call?.progress?.(10, '正在下载素材');
      const source = await fetch(String(args.url));
      if (!source.ok) throw Object.assign(new Error(`下载失败：HTTP ${source.status}`), { status: 400 });
      const blob = await source.blob();
      const fileName = args.fileName ? String(args.fileName) : guessFileName(args.url, blob.type);
      const when = args.takenAt ? new Date(String(args.takenAt)).toISOString() : new Date().toISOString();
      call?.progress?.(60, '正在上传到图库');
      const form = new FormData();
      form.append('assetData', new Blob([blob], { type: blob.type || 'application/octet-stream' }), fileName);
      form.append('fileCreatedAt', when);
      form.append('fileModifiedAt', when);
      form.append('filename', fileName);
      const result = await api('/assets', { method: 'POST', body: form });
      call?.progress?.(100, '已入库');
      return { id: result.id, status: result.status, fileName, bytes: blob.size };
    },
  },
};

async function main() {
  let actions = null;
  try {
    const mod = await import('acde:actions');
    actions = mod.default ?? mod.actions;
  } catch {
    actions = globalThis.acde?.actions ?? null;
  }
  if (!actions) {
    console.warn('[immich] 页面动作不可用：当前环境没有 acde:actions');
    return;
  }
  for (const [name, definition] of Object.entries(definitions)) {
    actions.handle(name, wrap(definition.handler));
  }
  console.log(`[immich] 已注册 ${Object.keys(definitions).length} 个页面动作`);
}

void main();

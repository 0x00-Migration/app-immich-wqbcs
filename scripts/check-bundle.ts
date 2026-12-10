/**
 * 打包前的地面检查：`acde build` 只按 `backend.files` 拷文件，缺什么不会报错，只会安静地少拷。
 * 我们在真机上就撞过一次 `upstream/web/build` 还没生成完就开始构建，产物里少了整个前端——
 * `acdev check` 仍然是绿的，装上去却是白屏。所以把"运行时真要读的东西"逐个探一遍再放行。
 *
 * 只读，不修改任何文件；CI 与本地 `bun run verify` 都会跑。
 */
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dir, '..');

/** 运行时会被读的文件/目录，与 acde.config.jsonc 的 backend.files 一一对应 */
const required = [
  'src/page/actions.js',
  'vendor/pg/usr/lib/postgresql/14/bin/postgres',
  'vendor/pg/usr/lib/postgresql/14/bin/initdb',
  'vendor/valkey/usr/local/bin/valkey-server',
  'vendor/node/bin/node.gz',
  'vendor/ffmpeg/ffmpeg',
  'vendor/ffmpeg/ffprobe',
  'vendor/syslibs',
  'vendor/build-data',
  'upstream/server/dist/main.js',
  'upstream/server/node_modules/sharp/package.json',
  'upstream/server/node_modules/exiftool-vendored.pl/bin/exiftool',
  'upstream/web/build/index.html',
  'upstream/web/build/_app',
];

const missing: string[] = [];
for (const rel of required) {
  if (!existsSync(join(root, rel))) missing.push(rel);
}

if (missing.length > 0) {
  console.error(`打包预检失败，缺 ${missing.length} 项（acdev build 会安静地少拷它们）：`);
  for (const rel of missing) console.error(`  - ${rel}`);
  console.error('先把它们补出来：`bun run tools/build-upstream.sh` 或按 tools/README.md 的三段管线。');
  process.exit(1);
}

/** 前端入口和动作脚本都不该是空文件——空文件说明上一步构建其实没跑完 */
const notEmpty = ['upstream/web/build/index.html', 'upstream/server/dist/main.js', 'src/page/actions.js'];
for (const rel of notEmpty) {
  if (statSync(join(root, rel)).size === 0) {
    console.error(`打包预检失败：${rel} 是空文件`);
    process.exit(1);
  }
}

const config = (await Bun.file(join(root, 'acde.config.jsonc')).text()).replace(/^\s*\/\/.*$/gm, '');
const declared = [...config.matchAll(/"(src|vendor|upstream)\/[^"]*"/g)].map((m) => m[0].slice(1, -1));
const undeclared = required.filter(
  (rel) => !declared.some((entry) => rel === entry || rel.startsWith(`${entry}/`)),
);
if (undeclared.length > 0) {
  console.error('打包预检失败：下面这些运行期依赖没有写进 acde.config.jsonc 的 backend.files');
  for (const rel of undeclared) console.error(`  - ${rel}`);
  process.exit(1);
}

console.log(`打包预检通过：${required.length} 项运行期依赖齐全，且都在 backend.files 里声明`);

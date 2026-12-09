/**
 * Node 运行时准备。
 *
 * Node 的可执行文件约 118MB，超过托管平台的单文件上限，因此随包发的是
 * `vendor/node/bin/node.gz`，首启时解压到应用数据目录（只做一次，之后复用）。
 * 解压是幂等的：目标文件存在且大小与清单一致就跳过。
 */
import { chmodSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { paths } from '../paths.ts';

const gzPath = join(paths.vendor, 'node/bin/node.gz');
const target = join(paths.runtime, 'node');

/** 返回可执行的 node 绝对路径；已解压则直接返回 */
export async function ensureNodeBinary(): Promise<string> {
  // 源码态/开发机可能直接放了未压缩的 node，优先用它
  const plain = join(paths.vendor, 'node/bin/node');
  if (existsSync(plain)) return plain;

  if (!existsSync(gzPath)) {
    throw new Error(`缺少 Node 运行时：${gzPath} 不存在`);
  }

  mkdirSync(paths.runtime, { recursive: true });
  const gzSize = statSync(gzPath).size;
  if (existsSync(target) && statSync(target).size > gzSize) return target;

  const packed = await Bun.file(gzPath).arrayBuffer();
  const raw = Bun.gunzipSync(new Uint8Array(packed));
  await Bun.write(target, raw);
  chmodSync(target, 0o755);
  console.log(`[immich] 已解出 Node 运行时 ${(raw.byteLength / 1024 / 1024).toFixed(0)}MB → ${target}`);
  return target;
}

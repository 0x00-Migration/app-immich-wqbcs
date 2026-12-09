#!/usr/bin/env bash
# 用 pnpm 的 hoisted 链接器产出实体依赖树（无符号链接），再打包。
set -uo pipefail
export PATH=/opt/node/bin:$PATH
OUT=/root/out
cd "$OUT"

echo "== hoisted 安装 =="
printf 'node-linker=hoisted\n' > .npmrc
rm -rf node_modules pnpm-lock.yaml
pnpm install --prod --no-frozen-lockfile 2>&1 | tail -8

echo "== 符号链接检查 =="
echo "符号链接数：$(find node_modules -type l 2>/dev/null | wc -l)"
du -sh node_modules 2>/dev/null

echo "== sharp 是否带 linux 预编译 =="
ls node_modules/sharp 2>/dev/null | head -5
ls node_modules/@img 2>/dev/null | head -5

echo "== 打包 =="
rm -f /root/out.tar
tar -cf /root/out.tar -C /root out
ls -lh /root/out.tar
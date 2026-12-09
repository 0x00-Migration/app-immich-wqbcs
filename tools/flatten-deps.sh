#!/usr/bin/env bash
# 把 pnpm 的符号链接依赖树换成 npm 的实体依赖树，并打包成 tar 便于落盘运输。
set -uo pipefail
export PATH=/opt/node/bin:$PATH
OUT=/root/out
cd "$OUT"

echo "== 用 npm 重装生产依赖（实体目录，无符号链接）=="
rm -rf node_modules
npm install --omit=dev --no-audit --no-fund --legacy-peer-deps 2>&1 | tail -6

echo "== 检查是否还有符号链接 =="
find node_modules -maxdepth 2 -type l | head -5
echo "符号链接数：$(find node_modules -type l | wc -l)"

echo "== 体积 =="
du -sh node_modules

echo "== 打包 =="
tar -cf /root/out.tar -C /root out
ls -lh /root/out.tar
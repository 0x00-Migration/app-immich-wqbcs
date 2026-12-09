#!/usr/bin/env bash
# 第二阶段：先构建工作区包，再构建服务端与前端，最后用 pnpm deploy 产出可提交的真实依赖树。
set -uo pipefail
export PATH=/opt/node/bin:$PATH
WORK=/root/immich
OUT=/root/out
cd "$WORK"

echo "== 工作区包清单 =="
for p in packages/*/package.json; do node -e "const p=require('./$p');console.log(p.name, p.scripts&&p.scripts.build?'build':'')" ; done 2>/dev/null | head -10

echo "== 构建所有工作区包 =="
pnpm -r --filter "./packages/**" run build 2>&1 | tail -8

echo "== 构建服务端 =="
pnpm --filter immich build 2>&1 | tail -6

echo "== 构建前端 =="
pnpm --filter immich-web build 2>&1 | tail -6

echo "== pnpm deploy（生产依赖，实体化）=="
rm -rf "$OUT"
pnpm --filter immich --prod deploy "$OUT" 2>&1 | tail -8

echo "== 产物体积 =="
du -sh server/dist web/build 2>/dev/null
du -sh "$OUT" 2>/dev/null
ls "$OUT" 2>/dev/null | head -8
echo "完成"
#!/usr/bin/env bash
# 组装最终入库形态：vendor（去符号链接）+ 上游构建产物，打成 tar 交给 Windows 侧解包
set -euo pipefail
STAGE=/opt/stage
rm -rf "$STAGE"
mkdir -p "$STAGE/upstream/server" "$STAGE/upstream/web"

echo "== vendor（dereference 符号链接）"
cp -rL /opt/vendor "$STAGE/vendor"
rm -f "$STAGE/vendor/node/bin/npm" "$STAGE/vendor/node/bin/npx" "$STAGE/vendor/node/bin/corepack"

echo "== 上游产物"
cp -r /root/out/dist "$STAGE/upstream/server/dist"
cp /root/out/package.json "$STAGE/upstream/server/package.json"
cp -r /root/out/node_modules "$STAGE/upstream/server/node_modules"
cp -r /root/immich/web/build "$STAGE/upstream/web/build"

echo "== 检查残留符号链接"
find "$STAGE" -type l | head -5
echo "== 体积"
du -sh "$STAGE"/* "$STAGE"/upstream/* 2>/dev/null | sort -h

echo "== 打包"
tar -C "$STAGE" -cf /mnt/d/xinjian/contributions/app-immich-wqbcs/.cache/stage.tar .
ls -lh /mnt/d/xinjian/contributions/app-immich-wqbcs/.cache/stage.tar
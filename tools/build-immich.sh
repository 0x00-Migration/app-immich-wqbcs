#!/usr/bin/env bash
# 在 Linux 侧构建 Immich 服务端与前端产物（生产依赖 + nest build + vite build）。
set -uo pipefail
export DEBIAN_FRONTEND=noninteractive

TB=/mnt/d/xinjian/contributions/app-immich-wqbcs/.cache/immich-v3.4.2.tar.gz
WORK=/root/immich
NODE_DIR=/opt/node

echo "== 1. Node 22 =="
if [ ! -x "$NODE_DIR/bin/node" ]; then
  ver=${NODE_VER:-v22.20.0}
  for url in \
    "https://nodejs.org/dist/$ver/node-$ver-linux-x64.tar.xz" \
    "https://registry.npmmirror.com/-/binary/node/$ver/node-$ver-linux-x64.tar.xz"; do
    echo "  尝试 $url"
    if curl -fsSL -m 600 -o /tmp/node.tar.xz "$url"; then
      if tar -tJf /tmp/node.tar.xz >/dev/null 2>&1; then
        mkdir -p "$NODE_DIR" && tar -xJf /tmp/node.tar.xz -C "$NODE_DIR" --strip-components=1 && break
      fi
    fi
  done
fi
export PATH="$NODE_DIR/bin:$PATH"
node -v; npm -v

echo "== 2. pnpm =="
if ! command -v pnpm >/dev/null; then
  npm i -g pnpm@10 --silent 2>&1 | tail -2
fi
pnpm -v

echo "== 3. 解出上游源码 =="
if [ ! -d "$WORK" ]; then
  mkdir -p "$WORK"
  tar -xzf "$TB" -C "$WORK" --strip-components=1
fi
cd "$WORK"
[ -f pnpm-workspace.yaml ] && echo "  workspace: $(head -5 pnpm-workspace.yaml | tr '\n' ' ')"
grep -o '"packageManager": *"[^"]*"' package.json || true

echo "== 4. pnpm install（生产+构建所需，最长步骤）=="
pnpm install --frozen-lockfile --prod=false 2>&1 | tail -15

echo "== 5. 构建服务端 =="
pnpm --filter immich build 2>&1 | tail -12

echo "== 6. 构建前端 =="
pnpm --filter immich-web build 2>&1 | tail -12 || pnpm --filter web build 2>&1 | tail -12

echo "== 7. 产物 =="
du -sh server/dist 2>/dev/null; du -sh web/build 2>/dev/null; du -sh server/node_modules 2>/dev/null
ls server/dist 2>/dev/null | head -5
echo "完成"
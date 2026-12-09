#!/usr/bin/env bash
# 验证 Valkey 9 官方二进制：解包、补缺失库、只开 unix socket 启动、PING 往返。
set -uo pipefail

SRC=/mnt/d/xinjian/contributions/app-immich-wqbcs/vendor
ROOT=/opt/valkey
LIBS=/opt/valkeylibs
SOCK=/tmp/valkey-test.sock

echo "== 解包 =="
rm -rf "$ROOT" "$LIBS"; mkdir -p "$ROOT" "$LIBS"
while read -r d; do
  d=$(printf '%s' "$d" | tr -d '\r')
  [ -z "$d" ] && continue
  tar -xzf "$SRC/.layers-valkey/$d.tar.gz" -C "$ROOT" 2>/dev/null || true
done < "$SRC/.layers-valkey-order.txt"
BIN=$(find "$ROOT" -name valkey-server -type f 2>/dev/null | head -1)
[ -z "$BIN" ] && { echo "FAIL: 找不到 valkey-server"; exit 1; }
echo "二进制: $BIN"

echo "== 补缺失库 =="
for round in 1 2 3; do
  total=0
  for lib in $(LD_LIBRARY_PATH="$LIBS" ldd "$BIN" 2>/dev/null | awk '/not found/{print $1}' | sort -u); do
    total=$((total + 1))
    src=$(find "$ROOT/usr/lib" -name "$lib" 2>/dev/null | head -1)
    [ -n "$src" ] && cp -Lf "$src" "$LIBS/" || echo "  镜像内没有：$lib"
  done
  [ "$total" -eq 0 ] && break
done

echo "== 版本 =="
LD_LIBRARY_PATH="$LIBS" "$BIN" --version

echo "== 只开 unix socket 启动（port 0）=="
LD_LIBRARY_PATH="$LIBS" "$BIN" --port 0 --unixsocket "$SOCK" --unixsocketperm 700 --save '' --appendonly no --daemonize yes --logfile /tmp/valkey.log
sleep 1
CLI=$(find "$ROOT" -name valkey-cli -type f 2>/dev/null | head -1)
echo "PING -> $(LD_LIBRARY_PATH=$LIBS $CLI -s "$SOCK" PING 2>&1)"
LD_LIBRARY_PATH="$LIBS" "$CLI" -s "$SOCK" SET k v >/dev/null 2>&1
echo "GET k -> $(LD_LIBRARY_PATH=$LIBS $CLI -s "$SOCK" GET k 2>&1)"
LD_LIBRARY_PATH="$LIBS" "$CLI" -s "$SOCK" SHUTDOWN NOSAVE 2>/dev/null
echo "== 体积 =="
du -sh "$ROOT/usr/bin" 2>/dev/null; du -sh "$LIBS"
echo "完成"
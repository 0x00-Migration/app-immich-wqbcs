#!/usr/bin/env bash
# 在 Linux 侧按层顺序解出镜像根文件系统（保留符号链接），然后验证 PG14 与服务端二进制。
set -euo pipefail

SRC=/mnt/d/xinjian/contributions/app-immich-wqbcs/vendor
ROOT=/opt/pgimg
LIBS=/opt/pglibs

echo "== 清理并解包 $ROOT =="
rm -rf "$ROOT"; mkdir -p "$ROOT" "$LIBS"
n=0
while read -r d; do
  d=$(printf '%s' "$d" | tr -d '\r')
  [ -z "$d" ] && continue
  n=$((n + 1))
  if [ ! -f "$SRC/.layers/$d.tar.gz" ]; then echo "  层文件不存在：$d"; continue; fi
  tar -xzf "$SRC/.layers/$d.tar.gz" -C "$ROOT" 2>&1 | head -2
done < "$SRC/.layers-order.txt"
echo "解包完成：$n 层，$(du -sh "$ROOT" | cut -f1)"

echo "== 补齐缺失库（只拷缺失项，不动 glibc）=="
resolve_missing() { LD_LIBRARY_PATH="$LIBS" ldd "$1" 2>/dev/null | awk '/not found/{print $1}' | sort -u; }
for round in 1 2 3 4 5; do
  total=0
  for bin in postgres initdb psql pg_ctl pg_isready; do
    for lib in $(resolve_missing "$ROOT/usr/lib/postgresql/14/bin/$bin"); do
      total=$((total + 1))
      src=$(find "$ROOT/usr/lib" -name "$lib" 2>/dev/null | head -1)
      if [ -n "$src" ]; then cp -Lf "$src" "$LIBS/"; else echo "  镜像内也没有：$lib"; fi
    done
  done
  echo "  第 $round 轮补齐 $total 个"
  [ "$total" -eq 0 ] && break
done

echo "== 版本 =="
LD_LIBRARY_PATH="$LIBS" "$ROOT/usr/lib/postgresql/14/bin/postgres" --version
LD_LIBRARY_PATH="$LIBS" "$ROOT/usr/lib/postgresql/14/bin/initdb" --version
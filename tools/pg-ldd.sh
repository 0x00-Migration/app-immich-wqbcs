#!/usr/bin/env bash
# 解析 Debian 版 PG14 在 Ubuntu/Dopame 上真正缺的共享库，只拷缺失项（绝不覆盖 glibc），迭代收敛后验证二进制可执行。
set -uo pipefail

SRC=/mnt/d/xinjian/contributions/app-immich-wqbcs/vendor/pgsql-root
BIN=usr/lib/postgresql/14/bin
LIBS=/root/pglibs
mkdir -p "$LIBS"

resolve_missing() {
  local target=$1
  LD_LIBRARY_PATH="$LIBS" ldd "$target" 2>/dev/null | awk '/not found/{print $1}' | sort -u
}

for round in 1 2 3 4; do
  total=0
  for bin in postgres initdb psql pg_ctl pg_isready; do
    for lib in $(resolve_missing "$SRC/$BIN/$bin"); do
      total=$((total + 1))
      src=$(find "$SRC/usr/lib" -name "$lib" -type f 2>/dev/null | head -1)
      if [ -n "$src" ]; then
        cp -f "$src" "$LIBS/"
        echo "  取回 $lib"
      else
        echo "  缺失且镜像内没有：$lib"
      fi
    done
  done
  echo "第 $round 轮：补齐 $total 个"
  [ "$total" -eq 0 ] && break
done

echo "== 依赖库清单 =="
ls "$LIBS" | tr '\n' ' '; echo

echo "== 版本 =="
LD_LIBRARY_PATH="$LIBS" "$SRC/$BIN/postgres" --version || echo "FAIL: 无法执行"
LD_LIBRARY_PATH="$LIBS" "$SRC/$BIN/initdb" --version || echo "FAIL: initdb 无法执行"
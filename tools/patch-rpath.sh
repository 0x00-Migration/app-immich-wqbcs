#!/usr/bin/env bash
# 给随包二进制写入 $ORIGIN 相对的 RPATH，替代全局 LD_LIBRARY_PATH。
#
# 为什么不用 LD_LIBRARY_PATH：initdb 会 fork /bin/sh，环境变量会被继承；
# 我们随包的 Debian readline 会遮蔽系统 bash 依赖的 readline，触发
# "sh: undefined symbol: rl_completion_rewrite_hook"。RPATH 只对被改写的
# 二进制自身生效，不污染任何子进程。
#
# 目录约定（vendor 下）：
#   pg/        PostgreSQL 发行版 rootfs（bin 在 pg/usr/lib/postgresql/14/bin）
#   pg/libs/   仅 psql 需要的 readline/tinfo（不进 syslibs，避免遮蔽系统库）
#   syslibs/   共享的系统级库（icu/ssl/krb5/systemd…）
#
# 用法：tools/patch-rpath.sh <repo-root>
set -euo pipefail

ROOT=${1:?repo root}
V="$ROOT/vendor"
command -v patchelf >/dev/null || { echo "需要 patchelf：apt-get install -y patchelf" >&2; exit 1; }

# 由二进制所在目录回溯到 vendor/syslibs 的相对路径
rpath_for() {
  local dir=$1
  local rel
  rel=$(python3 - "$dir" "$V" <<'PY'
import os, sys
d, v = sys.argv[1], sys.argv[2]
print(os.path.relpath(v, d))
PY
)
  # $ORIGIN -> vendor，此时 vendor 下的子目录直接拼
  printf '$ORIGIN/%s/syslibs:$ORIGIN/%s/pg/libs:$ORIGIN/%s/pg/usr/lib/x86_64-linux-gnu:$ORIGIN/%s/pg/usr/lib/postgresql/14/lib' \
    "$rel" "$rel" "$rel" "$rel"
}

patch_one() {
  local f=$1 dir rp
  [ -f "$f" ] || return 0
  file -b "$f" | grep -q ELF || return 0
  dir=$(dirname "$f")
  rp=$(rpath_for "$dir")
  patchelf --set-rpath "$rp" --force-rpath "$f"
  echo "  $f"
}

echo "改写 PG 二进制与库"
while IFS= read -r f; do patch_one "$f"; done < <(find "$V/pg" -type f \( -path '*/bin/*' -o -name '*.so' -o -name '*.so.*' \) ! -name '*.py' ! -name '*.pl' ! -name '*.sh')

echo "改写 Valkey"
while IFS= read -r f; do patch_one "$f"; done < <(find "$V/valkey" -type f -path '*/bin/*')

echo "改写完成的二进制数：$(find "$V/pg" "$V/valkey" -type f -exec sh -c 'file -b "$1" | grep -q ELF && echo 1' _ {} \; | wc -l)"
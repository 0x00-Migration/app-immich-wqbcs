#!/usr/bin/env bash
# 递归解析随包二进制真正需要的共享库闭包，用于补齐 vendor/syslibs。
#
# 为什么需要：Dopame（NixOS 派生）的加载器默认路径里没有 libkrb5/libicu/libsystemd 等，
# 而 PG、Valkey、ffmpeg、Node 原生模块都依赖它们。手写清单一定会漏（libgssapi ->
# libkrb5 -> libk5crypto …），所以用 objdump 读 NEEDED 做闭包。
#
# 用法：tools/resolve-syslibs.sh <rootfs> <outdir> <bin> [bin...]
#   rootfs  官方 postgres 镜像的 rootfs（如 /opt/pgimg）
#   outdir  输出目录（拷贝库真身，按 soname 命名）
set -euo pipefail

ROOTFS=${1:?rootfs}
OUT=${2:?outdir}
shift 2

mkdir -p "$OUT"

# glibc 核心与内核提供的库必须用系统自带版本，绝不能随包
CORE_RE='^(linux-vdso|ld-linux|libc\.so|libm\.so|libdl\.so|libpthread\.so|librt\.so|libresolv\.so|libutil\.so|libgcc_s\.so|libnsl\.so|libcrypt\.so|libmvec\.so)'

SEARCH="$ROOTFS/usr/lib/x86_64-linux-gnu
$ROOTFS/lib/x86_64-linux-gnu
$ROOTFS/usr/lib/postgresql/14/lib
$ROOTFS/usr/lib/postgresql/14/lib/postgresql
$ROOTFS/usr/lib
$ROOTFS/lib/x86_64-linux-gnu/nss"

resolve() { # soname -> path in rootfs
  local name=$1 d
  while IFS= read -r d; do
    [ -n "$d" ] || continue
    if [ -f "$d/$name" ]; then printf '%s\n' "$d/$name"; return 0; fi
  done <<< "$SEARCH"
  return 1
}

declare -A SEEN
QUEUE=("$@")
MISSING=()

while [ ${#QUEUE[@]} -gt 0 ]; do
  cur=${QUEUE[0]}
  QUEUE=("${QUEUE[@]:1}")
  [ -f "$cur" ] || continue
  while IFS= read -r need; do
    [ -n "$need" ] || continue
    [[ $need =~ $CORE_RE ]] && continue
    [ -n "${SEEN[$need]:-}" ] && continue
    SEEN[$need]=1
    if p=$(resolve "$need"); then
      cp -f "$p" "$OUT/$need"
      QUEUE+=("$p")
    else
      MISSING+=("$need")
    fi
  done < <(objdump -p "$cur" 2>/dev/null | awk '/NEEDED/{print $2}')
done

echo "已收集 ${#SEEN[@]} 个库 -> $OUT"
if [ ${#MISSING[@]} -gt 0 ]; then
  echo "rootfs 中找不到（需人工确认）：" >&2
  printf '  %s\n' "${MISSING[@]}" | sort -u >&2
fi
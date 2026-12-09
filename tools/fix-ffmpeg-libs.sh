#!/usr/bin/env bash
# 补齐 jellyfin-ffmpeg 缺失的系统库（从同一个镜像层里取）
set -uo pipefail
J=/root/ff/usr/lib/jellyfin-ffmpeg
LAYER=/root/immich-build/layers/10.tar.gz
mkdir -p /root/ff/usr/lib/x86_64-linux-gnu

for round in 1 2 3 4; do
  missing=$(LD_LIBRARY_PATH="$J/lib:/root/ff/usr/lib/x86_64-linux-gnu" ldd "$J/ffmpeg" 2>/dev/null | awk '/not found/{print $1}' | sort -u)
  [ -z "$missing" ] && break
  echo "第 $round 轮缺: $missing"
  for lib in $missing; do
    # 层里可能在 x86_64-linux-gnu 或别的目录
    p=$(tar -tzf "$LAYER" 2>/dev/null | grep -m1 -E "usr/lib(/x86_64-linux-gnu)?/$lib$")
    if [ -n "$p" ]; then
      tar -xzf "$LAYER" -C /root/ff "$p" 2>/dev/null && echo "  取到 $p"
    else
      echo "  !! 层里没有 $lib"
    fi
  done
done
echo "=== 结果"
LD_LIBRARY_PATH="$J/lib:/root/ff/usr/lib/x86_64-linux-gnu" "$J/ffmpeg" -version 2>&1 | head -3
LD_LIBRARY_PATH="$J/lib:/root/ff/usr/lib/x86_64-linux-gnu" "$J/ffprobe" -version 2>&1 | head -2
du -sh /root/ff/usr/lib/x86_64-linux-gnu
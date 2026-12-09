#!/usr/bin/env bash
echo "=== ffmpeg 相关配置"
grep -n "ffmpeg\|FFMPEG\|ffprobe" /root/out/dist/repositories/config.repository.js | head -10
echo "=== 从镜像层里找 ffmpeg 二进制"
for f in /root/immich-build/layers/*.tar.gz; do
  tar -tzf "$f" 2>/dev/null | grep -E '(^|/)ffmpeg($|/)|(^|/)ffprobe$' | head -5 | sed "s|^|$(basename "$f"): |"
done
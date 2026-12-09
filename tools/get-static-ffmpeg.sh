#!/usr/bin/env bash
# 优先拿完全静态的 ffmpeg/ffprobe（不依赖镜像里的系统库，跨环境最稳）
set -uo pipefail
cd /root
for url in \
  "https://johnvansickle.com/ffmpeg/releases/ffmpeg-release-amd64-static.tar.xz" \
  "https://www.johnvansickle.com/ffmpeg/releases/ffmpeg-release-amd64-static.tar.xz" \
  "https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-linux64-gpl.tar.xz" ; do
  echo "== 尝试 $url"
  if curl -fL --connect-timeout 15 --max-time 180 -o ff.tar.xz "$url"; then
    echo "  下载成功 $(du -h ff.tar.xz | cut -f1)"
    break
  fi
done
mkdir -p /root/ffstatic && tar -xJf ff.tar.xz -C /root/ffstatic 2>/dev/null && find /root/ffstatic -maxdepth 2 -name 'ff*' | head
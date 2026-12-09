#!/usr/bin/env bash
# 组装 vendor/build-data（geodata + 核心插件 + build-lock）与 vendor/ffmpeg
set -euo pipefail
V=/opt/vendor
B=/root/immich-build/rootfs/build
F=/root/ffstatic/ffmpeg-7.0.2-amd64-static

rm -rf "$V/build-data" "$V/ffmpeg"
mkdir -p "$V/build-data" "$V/ffmpeg"
cp -r "$B/geodata" "$V/build-data/geodata"
cp -r "$B/plugins" "$V/build-data/plugins"
cp "$B/build-lock.json" "$V/build-data/build-lock.json"
cp "$F/ffmpeg" "$F/ffprobe" "$V/ffmpeg/"
chmod 755 "$V/ffmpeg/ffmpeg" "$V/ffmpeg/ffprobe"

echo "  build-data: $(du -sh "$V/build-data" | cut -f1)"
echo "  ffmpeg:     $(du -sh "$V/ffmpeg" | cut -f1)"
echo "  vendor 合计: $(du -sh "$V" | cut -f1)"
"$V/ffmpeg/ffmpeg" -hide_banner -version | head -1
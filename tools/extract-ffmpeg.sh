#!/usr/bin/env bash
echo "=== dist 中的 ffmpeg 调用"
grep -rn "ffmpeg'" /root/out/dist --include=*.js | head -8
grep -rn '"ffmpeg"\|ffprobe' /root/out/dist --include=*.js | head -8
echo "=== 解出 jellyfin-ffmpeg"
mkdir -p /root/ff
tar -xzf /root/immich-build/layers/10.tar.gz -C /root/ff --wildcards 'usr/bin/ff*' 'usr/lib/jellyfin-ffmpeg/*' 2>/dev/null
du -sh /root/ff/usr/bin /root/ff/usr/lib/jellyfin-ffmpeg 2>/dev/null
echo "=== ldd"
LD_LIBRARY_PATH=/root/ff/usr/lib/jellyfin-ffmpeg ldd /root/ff/usr/bin/ffmpeg 2>&1 | grep -c "not found"
LD_LIBRARY_PATH=/root/ff/usr/lib/jellyfin-ffmpeg /root/ff/usr/bin/ffmpeg -version 2>&1 | head -3
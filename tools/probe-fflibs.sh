#!/usr/bin/env bash
D=/root/ff/usr/lib/x86_64-linux-gnu
ls -l "$D" | head -25
echo "=== 试直接 cat 是否可读"
file "$D"/libOpenCL.so.1 2>&1
echo "=== 显式指定"
J=/root/ff/usr/lib/jellyfin-ffmpeg
LD_LIBRARY_PATH="$D:$J/lib" ldd "$J/ffprobe" | grep -E 'OpenCL|dav1d|not found' | head
#!/usr/bin/env bash
F=/root/ffstatic/ffmpeg-7.0.2-amd64-static
"$F/ffmpeg" -version | head -2
"$F/ffprobe" -version | head -1
ldd "$F/ffmpeg" 2>&1 | head -3
du -sh "$F"
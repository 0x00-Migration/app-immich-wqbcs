#!/usr/bin/env bash
echo "=== vendor 剩余符号链接"
find /opt/vendor -type l | head -20
echo "=== node_modules 文件数"
find /root/out/node_modules -type f | wc -l
echo "=== web build 文件数"
find /root/immich/web/build -type f | wc -l
echo "=== node_modules 最大的目录"
du -sh /root/out/node_modules/* 2>/dev/null | sort -h | tail -12
echo "=== node_modules 里的符号链接"
find /root/out/node_modules -type l | wc -l
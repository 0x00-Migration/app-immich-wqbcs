#!/usr/bin/env bash
V=/opt/vendor
echo "=== vendor 各目录"
du -sh "$V"/* 2>/dev/null
echo "=== pg 内部"
du -sh "$V/pg"/* 2>/dev/null
du -sh "$V/pg/usr/lib/postgresql/14"/* 2>/dev/null
echo "=== node"
du -sh "$V/node"/* 2>/dev/null; ls -l "$V/node/bin"
echo "=== 单文件 >80MB"
find "$V" /root/out /root/immich/web/build -type f -size +80M -exec ls -lh {} \; 2>/dev/null | awk '{print $5, $9}'
echo "=== vendor 里的符号链接数量"
find "$V" -type l | wc -l
echo "=== 上游产物"
du -sh /root/out/dist /root/out/node_modules /root/immich/web/build
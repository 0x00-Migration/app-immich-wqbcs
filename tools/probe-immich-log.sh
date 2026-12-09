#!/usr/bin/env bash
# 抓 microservices 启动失败那一段的顶部错误行
n=$(grep -n "callInitHook" /home/pgtest/appdata/logs/immich-server.log | head -1 | cut -d: -f1)
echo "定位行: $n"
sed -n "$((n-40)),$((n+4))p" /home/pgtest/appdata/logs/immich-server.log
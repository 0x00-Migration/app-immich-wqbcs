#!/usr/bin/env bash
W=/root/immich/web/build
echo "=== 存储键名"
grep -rhoE "'(immich_[a-z_]+)'|\"(immich_[a-z_]+)\"" "$W" 2>/dev/null | sort -u | head -20
echo "=== localStorage 使用"
grep -rhoE "localStorage\.(get|set)Item\([^)]{0,40}" "$W" 2>/dev/null | sort -u | head -20
echo "=== 登录响应里是否 set-cookie（服务端代码）"
grep -rn "immich_access_token" /root/out/dist | head -5
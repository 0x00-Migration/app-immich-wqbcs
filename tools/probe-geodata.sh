#!/usr/bin/env bash
grep -rn "geodata" /root/out/dist/constants.js /root/out/dist/utils/*.js 2>/dev/null | head -20
echo "=== IMMICH_BUILD_DATA / resourcePaths 定义"
grep -rn "IMMICH_BUILD_DATA\|resourcePaths" /root/out/dist/ --include=*.js | head -20
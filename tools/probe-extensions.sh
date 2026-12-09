#!/usr/bin/env bash
cd /root/out/dist || exit 1
echo "=== 扩展创建语句"
grep -rhoE 'CREATE EXTENSION[^;]{0,70}' . | sort -u | head -20
echo "=== 是否提到 vectors 扩展"
grep -rn "vectors" . --include=*.js | grep -i "extension" | head -5
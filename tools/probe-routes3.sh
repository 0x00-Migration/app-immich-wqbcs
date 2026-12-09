#!/usr/bin/env bash
cd /root/out/dist/controllers
echo "=== asset-media"
grep -nE "Controller\(|^\s*(Post|Get|Put)\('" asset-media.controller.js | head -20
echo "=== user-admin"
grep -nE "Controller\(|^\s*(Post|Get|Put)\('" user-admin.controller.js | head -20
echo "=== 上传 DTO 字段"
grep -rn "deviceAssetId\|fileCreatedAt" ../dtos/*.js 2>/dev/null | head -10
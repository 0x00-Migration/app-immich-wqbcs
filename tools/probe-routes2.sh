#!/usr/bin/env bash
cd /root/out/dist/controllers
ls | tr '\n' ' '; echo
echo "=== admin 路由"
grep -nE "^\s*(Post|Get|Put|Delete)\('" admin.controller.js 2>/dev/null | head -20
echo "=== 谁来处理上传（asset 控制器顶部的 Post()）"
sed -n '60,110p' asset.controller.js
echo "=== server 控制器的公开端点"
grep -nE "^\s*(Post|Get)\('" server.controller.js 2>/dev/null | head -20
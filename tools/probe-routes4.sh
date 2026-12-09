#!/usr/bin/env bash
cd /root/out/dist/controllers
echo "=== user-admin 顶部（不含 :id 的）"
grep -nE "^\s*(Post|Get|Put)\('?[a-z-]*'?\)" user-admin.controller.js | head -12
echo "=== user-admin 的 Post() 无参"
grep -nB2 -A12 "^\s*Post()," user-admin.controller.js | head -40
echo "=== asset 上传入口（Controller(Asset) 之前的 Post）"
sed -n '200,260p' asset.controller.js
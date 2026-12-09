#!/usr/bin/env bash
cd /root/out/dist
echo "=== auth.controller status 附近"
sed -n '140,175p' controllers/auth.controller.js
echo "=== Public 装饰器用法"
grep -rn "Public(" controllers/auth.controller.js | head
echo "=== 守卫里对 public 的判断"
grep -rn "IS_PUBLIC\|isPublic\|SkippedAuth\|metadata" core/*.js middleware/*.js 2>/dev/null | head -20
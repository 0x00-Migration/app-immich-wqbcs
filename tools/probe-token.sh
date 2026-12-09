#!/usr/bin/env bash
set -uo pipefail
APP=/opt/app; DATA=/home/pgtest/appdata
su pgtest -s /bin/bash -c "cd $DATA && APP_PORT=18080 nohup /usr/local/bin/bun $APP/src/server.ts >> /home/pgtest/app.log 2>&1 &"
for i in $(seq 1 60); do sleep 2; curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping && break; done
echo "--- 登录"
R=$(curl -s -X POST http://127.0.0.1:18080/api/auth/login -H 'content-type: application/json' -d '{"email":"admin@immich.local","password":"immich-admin-2026"}')
echo "$R" | head -c 400; echo
T=$(printf '%s' "$R" | python3 -c 'import sys,json;print(json.load(sys.stdin).get("accessToken",""))')
echo "token 长度: ${#T}"
echo "--- 用 Bearer 取 /api/users/me"
curl -s -o /dev/null -w 'me:%{http_code}\n' -H "authorization: Bearer $T" http://127.0.0.1:18080/api/users/me
echo "--- 带 cookie 形式"
curl -s -o /dev/null -w 'me-cookie:%{http_code}\n' -H "cookie: immich_access_token=$T" http://127.0.0.1:18080/api/users/me
echo "--- 直连 immich 端口"
PORT=$(grep -oE 'listening on http://127.0.0.1:[0-9]+' "$DATA/logs/immich-server.log" | tail -1 | grep -oE '[0-9]+$')
curl -s -o /dev/null -w "direct:%{http_code}\n" -H "authorization: Bearer $T" "http://127.0.0.1:$PORT/api/users/me"
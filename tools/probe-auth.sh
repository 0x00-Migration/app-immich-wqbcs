#!/usr/bin/env bash
# 同一次调用内：起服务 → 直连/反代对比
set -uo pipefail
APP=/opt/app
DATA=/home/pgtest/appdata
LOG=/home/pgtest/app.log
su pgtest -s /bin/bash -c "cd $DATA && APP_PORT=18080 nohup /usr/local/bin/bun $APP/src/server.ts >> $LOG 2>&1 &"
for i in $(seq 1 90); do sleep 2; curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping && break; done
PORT=$(grep -oE 'listening on http://127.0.0.1:[0-9]+' "$DATA/logs/immich-server.log" | tail -1 | grep -oE '[0-9]+$')
echo "immich 内部端口: $PORT"
echo "--- 直连 auth/status"
curl -s -i "http://127.0.0.1:$PORT/api/auth/status" | head -12
echo "--- 反代 auth/status"
curl -s -i "http://127.0.0.1:18080/api/auth/status" | head -12
echo "--- 直连 ping"
curl -s "http://127.0.0.1:$PORT/api/server/ping"; echo
echo "--- 反代 ping"
curl -s "http://127.0.0.1:18080/api/server/ping"; echo
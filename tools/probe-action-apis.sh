#!/usr/bin/env bash
set -uo pipefail
APP=/opt/app; DATA=/home/pgtest/appdata
if ! curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping; then
  su pgtest -s /bin/bash -c "cd $DATA && APP_PORT=18080 nohup /usr/local/bin/bun $APP/src/server.ts >> /home/pgtest/app.log 2>&1 &"
  for i in $(seq 1 60); do sleep 2; curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping && break; done
fi
T=$(curl -s -X POST http://127.0.0.1:18080/api/auth/login -H 'content-type: application/json' \
  -d '{"email":"admin@immich.local","password":"immich-admin-2026"}' | python3 -c 'import sys,json;print(json.load(sys.stdin)["accessToken"])')
echo "=== search/metadata"
curl -s -X POST http://127.0.0.1:18080/api/search/metadata -H "authorization: Bearer $T" -H 'content-type: application/json' \
  -d '{"size":5,"page":1,"withExif":true}' | head -c 500; echo
echo "=== assets/statistics"
curl -s -H "authorization: Bearer $T" http://127.0.0.1:18080/api/assets/statistics; echo
echo "=== albums"
curl -s -H "authorization: Bearer $T" http://127.0.0.1:18080/api/albums | head -c 200; echo
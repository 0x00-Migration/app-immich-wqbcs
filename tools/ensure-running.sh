#!/usr/bin/env bash
# 起（或复用）运行中的实例，并导出 OpenAPI 供核对端点
set -uo pipefail
APP=/opt/app
DATA=/home/pgtest/appdata
LOG=/home/pgtest/app.log
if ! curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping; then
  echo "== 未运行，拉起"
  su pgtest -s /bin/bash -c "cd $DATA && APP_PORT=18080 nohup /usr/local/bin/bun $APP/src/server.ts >> $LOG 2>&1 &"
  for i in $(seq 1 90); do
    sleep 2
    curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping && break
  done
fi
echo "ping: $(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18080/api/server/ping)"
curl -s http://127.0.0.1:18080/api/open-api -o /root/openapi.json
echo "openapi: $(du -h /root/openapi.json | cut -f1)"
python3 - <<'PY'
import json
d=json.load(open('/root/openapi.json'))
paths=d.get('paths',{})
want=('auth/','albums','assets','timeline','users','shared-links','api-keys','server-info','search')
for p in sorted(paths):
    if any(w in p for w in want):
        print(p, ','.join(k.upper() for k in paths[p]))
PY
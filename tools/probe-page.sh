#!/usr/bin/env bash
set -uo pipefail
APP=/opt/app; DATA=/home/pgtest/appdata
echo "=== 确认 /search/metadata 存在"
grep -c '/search/metadata' /root/immich/packages/sdk/build/fetch-client.js
echo "=== 布局同步"
cp -r /mnt/d/xinjian/contributions/app-immich-wqbcs/src/* "$APP/src/" && chmod -R a+rX "$APP/src"
su pgtest -s /bin/bash -c "cd $DATA && APP_PORT=18080 nohup /usr/local/bin/bun $APP/src/server.ts >> /home/pgtest/app.log 2>&1 &"
for i in $(seq 1 60); do sleep 2; curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping && break; done
echo "=== 首页是否注入动作脚本"
curl -s http://127.0.0.1:18080/ | grep -o '__dopame/actions.js' | head -2
echo "=== 动作脚本是否可取"
curl -s -o /dev/null -w 'actions.js:%{http_code} %{content_type}\n' http://127.0.0.1:18080/__dopame/actions.js
echo "=== 首页状态与大小"
curl -s -o /dev/null -w 'index:%{http_code} %{size_download}B\n' http://127.0.0.1:18080/
echo "=== 一个静态资源"
A=$(curl -s http://127.0.0.1:18080/ | grep -oE '/_app/immutable/[^"]+\.js' | head -1)
echo "asset: $A"
curl -s -o /dev/null -w 'asset:%{http_code} %{size_download}B\n' "http://127.0.0.1:18080$A"
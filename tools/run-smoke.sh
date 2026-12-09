#!/usr/bin/env bash
# 起服务 → 跑冒烟（一次调用内完成，避免 WSL 会话结束时进程被回收）
set -uo pipefail
APP=/opt/app
DATA=/home/pgtest/appdata
LOG=/home/pgtest/app.log
su pgtest -s /bin/bash -c "cd $DATA && APP_PORT=18080 nohup /usr/local/bin/bun $APP/src/server.ts >> $LOG 2>&1 &"
for i in $(seq 1 90); do sleep 2; curl -sf -o /dev/null http://127.0.0.1:18080/api/server/ping && break; done
echo "ping: $(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18080/api/server/ping)"
cd /root
FFMPEG=/opt/vendor/ffmpeg/ffmpeg MEDIA_DIR=/home/pgtest/media-test BASE=http://127.0.0.1:18080 \
  SMOKE_DEBUG=1 /usr/local/bin/bun /mnt/d/xinjian/contributions/app-immich-wqbcs/scripts/smoke.ts
echo "== 后端日志尾部"
tail -6 "$LOG"
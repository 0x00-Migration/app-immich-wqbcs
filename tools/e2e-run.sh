#!/usr/bin/env bash
# 端到端联调（非特权用户，模拟 Dopame 上应用以普通用户运行）。
set -uo pipefail
export PATH=/opt/node/bin:/root/.bun/bin:$PATH
APP=/opt/app
DATA=/home/pgtest/appdata
LOG=/home/pgtest/app.log
REPO=/mnt/d/xinjian/contributions/app-immich-wqbcs
U=pgtest

pkill -f "src/server.ts" 2>/dev/null
pkill -f "postgres -D $DATA" 2>/dev/null
fuser -k 18080/tcp 2>/dev/null
sleep 1

echo "== 布局 =="
rm -rf "$APP" "$DATA"
mkdir -p "$APP/upstream/server" "$APP/upstream/web" "$DATA"
cp -r "$REPO/src" "$APP/src"
ln -s /opt/vendor "$APP/vendor"
cp -r /root/out/dist "$APP/upstream/server/dist"
cp -r /root/out/node_modules "$APP/upstream/server/node_modules"
cp /root/out/package.json "$APP/upstream/server/package.json"
cp -r /root/immich/web/build "$APP/upstream/web/build"
chmod -R a+rX "$APP"
chown -R "$U:$U" "$DATA"
rm -f "$LOG"; touch "$LOG"; chown "$U:$U" "$LOG"
echo "  $(du -sh $APP | cut -f1)"

echo "== 启动后端（用户 $U）=="
su "$U" -s /bin/bash -c "cd $DATA && APP_PORT=18080 nohup /usr/local/bin/bun $APP/src/server.ts >> $LOG 2>&1 &"
code=""
for i in $(seq 1 90); do
  sleep 2
  code=$(curl -s -o /tmp/ping.txt -w '%{http_code}' http://127.0.0.1:18080/api/server/ping 2>/dev/null)
  [ "$code" = "200" ] && break
done
echo "  ping 状态: ${code:-无响应}"
echo "  ping 内容: $(head -c 160 /tmp/ping.txt 2>/dev/null)"

echo "== 后端日志 =="
tail -20 "$LOG"
echo "== 各服务日志尾部 =="
for f in "$DATA"/logs/*.log; do echo "--- $(basename "$f") ---"; tail -6 "$f"; done 2>/dev/null
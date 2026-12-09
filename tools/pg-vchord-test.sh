#!/usr/bin/env bash
# 决定性测试：官方 PG14 + vchord 能否真正初始化、启动、加载扩展并执行向量距离查询。
# PG 拒绝以 root 运行，容器/系统里需要非特权用户。
set -uo pipefail

ROOT=/opt/pgimg
LIBS=/opt/pglibs
BIN=$ROOT/usr/lib/postgresql/14/bin
SHARE=$ROOT/usr/share/postgresql/14
RUNUSER=pgtest
HOME_DIR=/home/$RUNUSER
DATA=$HOME_DIR/data
SOCK=$HOME_DIR/sock

id -u "$RUNUSER" >/dev/null 2>&1 || useradd -m -s /bin/bash "$RUNUSER"
chmod -R a+rX "$ROOT" "$LIBS" 2>/dev/null
rm -rf "$DATA" "$SOCK"; mkdir -p "$DATA" "$SOCK"; chown -R "$RUNUSER:$RUNUSER" "$HOME_DIR"

run_as() { su "$RUNUSER" -s /bin/bash -c "export LD_LIBRARY_PATH=$LIBS; $1"; }

echo "== 1. initdb（-L 指定 share）=="
if ! run_as "$BIN/initdb -D $DATA -L $SHARE -U postgres --auth=trust --no-sync" >/root/initdb.log 2>&1; then
  echo "FAIL"; tail -15 /root/initdb.log; exit 1
fi
echo "OK"

echo "== 2. 启动（只用 unix socket，不开 TCP）=="
if ! run_as "$BIN/pg_ctl -D $DATA -o \"-k $SOCK -c listen_addresses=''\" -l $HOME_DIR/pg.log -w start"; then
  echo "FAIL"; tail -20 "$HOME_DIR/pg.log"; exit 1
fi
echo "OK"

echo "== 3. 直接 CREATE EXTENSION（预期暴露编译期绝对路径问题）=="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION vchord;'" 2>&1 | tail -3

echo "== 4. 把 share 映射到编译期绝对路径后重试 =="
if [ ! -e /usr/share/postgresql/14 ]; then
  mkdir -p /usr/share/postgresql
  ln -s "$SHARE" /usr/share/postgresql/14
  echo "已建立 /usr/share/postgresql/14 → $SHARE"
fi
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION IF NOT EXISTS vchord;'" 2>&1 | tail -3
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -tAc \"SELECT 'vchord ' || extversion FROM pg_extension WHERE extname='vchord';\""

echo "== 5. pgvectors =="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION IF NOT EXISTS vectors;'" 2>&1 | tail -2

echo "== 6. 向量检索实测 =="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c \"CREATE TABLE IF NOT EXISTS t (id int, embedding vector(3)); INSERT INTO t VALUES (1,'[1,2,3]'),(2,'[1,2,4]'),(3,'[9,9,9]'); SELECT id, embedding <-> '[1,2,3]' AS dist FROM t ORDER BY embedding <-> '[1,2,3]' LIMIT 3;\"" 2>&1 | tail -10

echo "== 7. 版本与体积 =="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -tAc 'SELECT version();'"
du -sh "$ROOT/usr/lib/postgresql/14" "$SHARE" "$LIBS"

echo "== 8. 关停 =="
run_as "$BIN/pg_ctl -D $DATA -m fast stop" >/dev/null 2>&1
echo "完成"
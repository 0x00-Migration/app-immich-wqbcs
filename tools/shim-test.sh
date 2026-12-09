#!/usr/bin/env bash
# 验证 LD_PRELOAD 路径垫片：不用 proot、不用 root，PG 直接跑随包目录。
set -uo pipefail
SRC=/mnt/d/xinjian/contributions/app-immich-wqbcs/native
SHIM=/opt/shim
ROOT=/opt/pgimg
LIBS=/opt/pglibs
ROOTLINK=/opt/shimroot
BIN=$ROOT/usr/lib/postgresql/14/bin
U=pgtest
DATA=/home/$U/data3
SOCK=/home/$U/sock3
PORT=1211

echo "== 1. 编译垫片 =="
mkdir -p "$SHIM"
gcc -shared -fPIC -O2 -Wall -Wextra -o "$SHIM/libpgpathshim.so" "$SRC/pgpathshim.c" -ldl 2>&1 | head -20
ls -l "$SHIM/libpgpathshim.so"

echo "== 2. 准备 shimroot =="
rm -rf "$ROOTLINK"; mkdir -p "$ROOTLINK"
ln -s "$ROOT/usr" "$ROOTLINK/usr"
rm -rf /usr/share/postgresql/14 /usr/lib/postgresql/14 2>/dev/null

echo "== 3. 清理旧实例 =="
pkill -f "postgres -D /home/$U/data" 2>/dev/null; sleep 1
rm -rf "$DATA" "$SOCK"; mkdir -p "$DATA" "$SOCK"; chown -R "$U:$U" "$DATA" "$SOCK"

ENVV="export LD_LIBRARY_PATH=$LIBS; export LD_PRELOAD=$SHIM/libpgpathshim.so; export PG_SHIM_ROOT=$ROOTLINK;"
as_user() { su "$U" -s /bin/bash -c "$ENVV $1"; }

echo "== 4. initdb（默认路径，全靠垫片）=="
as_user "$BIN/initdb -D $DATA -U postgres --auth=trust --no-sync" >/tmp/shim-initdb.log 2>&1
if [ $? -ne 0 ]; then echo "FAIL"; tail -12 /tmp/shim-initdb.log; else echo "OK"; fi

echo "== 5. 预载 vchord 并启动 =="
printf "shared_preload_libraries = 'vchord.so'\nport = %s\n" "$PORT" >> "$DATA/postgresql.conf"
as_user "$BIN/pg_ctl -D $DATA -o \"-k $SOCK -c listen_addresses=''\" -l $DATA/../pg3.log -w start" 2>&1 | tail -3
tail -4 "$DATA/../pg3.log" 2>/dev/null | sed 's/^/    /'

echo "== 6. 建扩展 + 向量检索 =="
as_user "$BIN/psql -h $SOCK -p $PORT -U postgres -d postgres -v ON_ERROR_STOP=1 -c 'CREATE EXTENSION vector CASCADE;' -c 'CREATE EXTENSION vchord CASCADE;' -c \"SELECT extname||' '||extversion AS ext FROM pg_extension ORDER BY 1;\"" 2>&1 | tail -8
as_user "$BIN/psql -h $SOCK -p $PORT -U postgres -d postgres -c \"CREATE TABLE t (id int, embedding vector(3)); INSERT INTO t VALUES (1,'[1,2,3]'),(2,'[1,2,4]'),(3,'[9,9,9]'); SELECT id, round((embedding <-> '[1,2,3]')::numeric,4) d FROM t ORDER BY embedding <-> '[1,2,3]';\"" 2>&1 | tail -8

echo "== 7. 关停 =="
as_user "$BIN/pg_ctl -D $DATA -m fast stop" >/dev/null 2>&1
echo "完成"
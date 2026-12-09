#!/usr/bin/env bash
# 第二轮：按 Immich 官方镜像的方式预载扩展，验证 vchord 建库、建表、向量检索全链路。
set -uo pipefail

ROOT=/opt/pgimg
LIBS=/opt/pglibs
BIN=$ROOT/usr/lib/postgresql/14/bin
SHARE=$ROOT/usr/share/postgresql/14
U=pgtest
DATA=/home/$U/data
SOCK=/home/$U/sock
run_as() { su "$U" -s /bin/bash -c "export LD_LIBRARY_PATH=$LIBS; $1"; }

echo "== 0. 预载扩展（模拟官方镜像的 shared_preload_libraries）=="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c \"ALTER SYSTEM SET shared_preload_libraries = 'vchord.so';\""
run_as "$BIN/pg_ctl -D $DATA -o \"-k $SOCK -c listen_addresses=''\" -l /home/$U/pg.log -w restart"
grep -i "preload" /home/$U/pg.log | tail -3

echo "== 1. CREATE EXTENSION vector =="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION IF NOT EXISTS vector CASCADE;'" 2>&1 | tail -3

echo "== 2. CREATE EXTENSION vchord CASCADE =="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION IF NOT EXISTS vchord CASCADE;'" 2>&1 | tail -3

echo "== 3. 扩展清单 =="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -tAc \"SELECT extname||' '||extversion FROM pg_extension ORDER BY 1;\""

echo "== 4. 向量检索 =="
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c \"DROP TABLE IF EXISTS t; CREATE TABLE t (id int, embedding vector(3)); INSERT INTO t VALUES (1,'[1,2,3]'),(2,'[1,2,4]'),(3,'[9,9,9]'); SELECT id, round((embedding <-> '[1,2,3]')::numeric,4) AS dist FROM t ORDER BY embedding <-> '[1,2,3]' LIMIT 3;\"" 2>&1 | tail -10

echo "== 5. 验证是否依赖编译期绝对路径 =="
rm -f /usr/share/postgresql/14
run_as "$BIN/psql" -h "$SOCK" -U postgres -d postgres -c "DROP EXTENSION vchord;" >/dev/null 2>&1
run_as "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION vchord;'" 2>&1 | tail -2

echo "== 6. 关停 =="
run_as "$BIN/pg_ctl -D $DATA -m fast stop" >/dev/null 2>&1
echo "完成"
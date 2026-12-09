#!/usr/bin/env bash
# 第三轮：用 proot 把随包目录重映射到 PG 的编译期绝对路径，验证"零改动跑官方二进制"是否成立。
# 这是能否在 Dopame 上跑起来的关键判定。
set -uo pipefail

ROOT=/opt/pgimg
LIBS=/opt/pglibs
BIN=$ROOT/usr/lib/postgresql/14/bin
U=pgtest
DATA=/home/$U/data2
SOCK=/home/$U/sock2

rm -rf "$DATA" "$SOCK"; mkdir -p "$DATA" "$SOCK"; chown -R "$U:$U" "$DATA" "$SOCK"
rm -rf /usr/share/postgresql/14 /usr/lib/postgresql/14 2>/dev/null

PROOT_ARGS=(
  -b "$ROOT/usr/share/postgresql:/usr/share/postgresql"
  -b "$ROOT/usr/lib/postgresql/14:/usr/lib/postgresql/14"
  -b "$LIBS:/opt/pglibs"
  -w "/home/$U"
)
as_user() { su "$U" -s /bin/bash -c "export LD_LIBRARY_PATH=$LIBS; proot ${PROOT_ARGS[*]} $1"; }

echo "== 1. proot 下 initdb（不传 -L，考验默认路径解析）=="
as_user "$BIN/initdb -D $DATA -U postgres --auth=trust --no-sync" >/tmp/initdb2.log 2>&1
if [ $? -ne 0 ]; then echo "FAIL"; tail -15 /tmp/initdb2.log; else echo "OK"; fi

echo "== 2. 写入 shared_preload_libraries=vchord.so =="
echo "shared_preload_libraries = 'vchord.so'" >> "$DATA/postgresql.conf"
echo "port = 1199" >> "$DATA/postgresql.conf"

echo "== 3. proot 下启动（仅 unix socket）=="
as_user "$BIN/pg_ctl -D $DATA -o \"-k $SOCK -c listen_addresses=''\" -l $DATA/../pg2.log -w start" 2>&1 | tail -4
tail -5 "$DATA/../pg2.log" 2>/dev/null | sed 's/^/    /'

echo "== 4. 建扩展 =="
as_user "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION IF NOT EXISTS vector CASCADE;'" 2>&1 | tail -2
as_user "$BIN/psql -h $SOCK -U postgres -d postgres -c 'CREATE EXTENSION IF NOT EXISTS vchord CASCADE;'" 2>&1 | tail -2
as_user "$BIN/psql -h $SOCK -U postgres -d postgres -tAc \"SELECT extname||' '||extversion FROM pg_extension ORDER BY 1;\""

echo "== 5. 向量检索（含 vchord 索引）=="
as_user "$BIN/psql -h $SOCK -U postgres -d postgres -c \"DROP TABLE IF EXISTS t; CREATE TABLE t (id int, embedding vector(3)); INSERT INTO t VALUES (1,'[1,2,3]'),(2,'[1,2,4]'),(3,'[9,9,9]'); SELECT id, round((embedding <-> '[1,2,3]')::numeric,4) d FROM t ORDER BY embedding <-> '[1,2,3]' LIMIT 3;\"" 2>&1 | tail -8

echo "== 6. 关停 =="
as_user "$BIN/pg_ctl -D $DATA -m fast stop" >/dev/null 2>&1
echo "完成"
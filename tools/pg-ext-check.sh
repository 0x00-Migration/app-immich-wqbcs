#!/usr/bin/env bash
# 在已由 proot 启动的 PG 上验证 vchord：建扩展、建表、向量检索、索引。
set -uo pipefail
ROOT=/opt/pgimg
LIBS=/opt/pglibs
BIN=$ROOT/usr/lib/postgresql/14/bin
SOCK=/home/pgtest/sock2

PSQL="su pgtest -s /bin/bash -c"
PROOT="proot -b $ROOT/usr/share/postgresql:/usr/share/postgresql -b $ROOT/usr/lib/postgresql/14:/usr/lib/postgresql/14 -b $LIBS:/opt/pglibs -w /home/pgtest"

q() { $PSQL "export LD_LIBRARY_PATH=$LIBS; $PROOT $BIN/psql -h $SOCK -p 1199 -U postgres -d postgres -v ON_ERROR_STOP=1 -c \"$1\""; }

echo "== 建 vector =="
q "CREATE EXTENSION IF NOT EXISTS vector CASCADE;" 2>&1 | tail -2
echo "== 建 vchord =="
q "CREATE EXTENSION IF NOT EXISTS vchord CASCADE;" 2>&1 | tail -3
echo "== 扩展清单 =="
q "SELECT extname || ' ' || extversion AS ext FROM pg_extension ORDER BY 1;" 2>&1 | tail -8
echo "== 表与检索 =="
q "DROP TABLE IF EXISTS t; CREATE TABLE t (id int, embedding vector(3)); INSERT INTO t VALUES (1,'[1,2,3]'),(2,'[1,2,4]'),(3,'[9,9,9]'); SELECT id, round((embedding <-> '[1,2,3]')::numeric,4) AS dist FROM t ORDER BY embedding <-> '[1,2,3]' LIMIT 3;" 2>&1 | tail -10
echo "== 版本 =="
q "SELECT version();" 2>&1 | tail -3
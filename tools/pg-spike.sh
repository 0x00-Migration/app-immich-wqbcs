#!/usr/bin/env bash
# VectorChord 可行性实测：验证官方镜像里的 PG14 + vchord.so 能否在 Linux 上真正初始化并加载扩展。
# 在 WSL/Ubuntu 里以 root 运行：bash tools/pg-spike.sh
set -uo pipefail

SRC=/mnt/d/xinjian/contributions/app-immich-wqbcs/vendor/pgsql-root
WORK=/root/pgtest
PG=$WORK/pg
LIB=$WORK/lib
DATA=$WORK/data
SOCK=$WORK/sock

echo "== 1. 准备 =="
rm -rf "$WORK"; mkdir -p "$WORK" "$LIB" "$DATA" "$SOCK"
cp -r "$SRC/usr/lib/postgresql/14" "$PG"
cp -n "$SRC"/usr/lib/x86_64-linux-gnu/*.so* "$LIB"/ 2>/dev/null
chmod +x "$PG"/bin/* 2>/dev/null
echo "PG 目录: $(du -sh "$PG" | cut -f1)  依赖库: $(du -sh "$LIB" | cut -f1)"

echo "== 2. 二进制能否执行 =="
export LD_LIBRARY_PATH="$LIB"
"$PG/bin/postgres" --version || { echo "FAIL: postgres 无法运行"; exit 1; }

echo "== 3. 缺哪些库 =="
missing=0
for bin in postgres initdb psql; do
  if ldd "$PG/bin/$bin" 2>/dev/null | grep -q "not found"; then
    echo "[$bin]"; ldd "$PG/bin/$bin" | grep "not found"
    missing=1
  fi
done
[ "$missing" -eq 0 ] && echo "所有二进制依赖齐全"

echo "== 4. initdb（-L 显式指定 share 目录）=="
"$PG/bin/initdb" -D "$DATA" -L "$PG/share" -U postgres --auth=trust --no-sync >/root/initdb.log 2>&1
rc=$?
if [ $rc -ne 0 ]; then echo "FAIL: initdb 返回 $rc"; tail -20 /root/initdb.log; exit 1; fi
echo "initdb OK"

echo "== 5. 启动 =="
"$PG/bin/pg_ctl" -D "$DATA" -o "-k $SOCK -c listen_addresses=''" -l /root/pg.log -w start || { echo "FAIL: 启动失败"; tail -30 /root/pg.log; exit 1; }
echo "启动 OK"

echo "== 6. CREATE EXTENSION vchord（不伪造路径，先看真实行为）=="
"$PG/bin/psql" -h "$SOCK" -U postgres -d postgres -c "CREATE EXTENSION IF NOT EXISTS vchord;" 2>&1 | tail -5

echo "== 7. 检查扩展是否真的可用 =="
"$PG/bin/psql" -h "$SOCK" -U postgres -d postgres -tAc "SELECT extversion FROM pg_extension WHERE extname='vchord';" 2>&1 | tail -3
"$PG/bin/psql" -h "$SOCK" -U postgres -d postgres -c "SELECT '[1,2,3]'::vector <-> '[1,2,4]'::vector AS dist;" 2>&1 | tail -5

echo "== 8. 停库 =="
"$PG/bin/pg_ctl" -D "$DATA" -m fast stop >/dev/null 2>&1
echo "完成"
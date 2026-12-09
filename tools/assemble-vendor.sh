#!/usr/bin/env bash
# 组装随包 vendor 目录：PG 前缀树（含垫片与补库）、Valkey、Node。
set -uo pipefail
V=/opt/vendor
PGIMG=/opt/pgimg
PGLIBS=/opt/pglibs
SHIM=/opt/shim/libpgpathshim.so

rm -rf "$V"; mkdir -p "$V"

echo "== PG =="
mkdir -p "$V/pg/usr/lib/postgresql" "$V/pg/usr/share" "$V/pg/usr/lib/x86_64-linux-gnu"
cp -a "$PGIMG/usr/lib/postgresql/14" "$V/pg/usr/lib/postgresql/"
cp -a "$PGIMG/usr/share/postgresql" "$V/pg/usr/share/"
cp -a "$PGLIBS/." "$V/pg/usr/lib/x86_64-linux-gnu/"
cp -a "$SHIM" "$V/pg/libpgpathshim.so"
# 去掉用不到的 contrib（保留 vector/vchord 与基础扩展）
KEEP="vector|vchord|plpgsql|pgcrypto|uuid-ossp|pg_stat_statements|btree_gin|btree_gist|pg_trgm|unaccent|citext|hstore|intarray|tablefunc|fuzzystrmatch|pgcrypto|earthdistance|cube|ltree|dblink"
for so in "$V"/pg/usr/lib/postgresql/14/lib/*.so; do
  b=$(basename "$so" .so)
  echo "$b" | grep -Eq "^($KEEP)$" || rm -f "$so"
done
du -sh "$V/pg"

echo "== Valkey =="
mkdir -p "$V/valkey/usr/local/bin"
find /opt/valkey -name 'valkey-server' -o -name 'valkey-cli' | while read -r f; do cp -a "$f" "$V/valkey/usr/local/bin/"; done
[ -d /opt/valkeylibs ] && mkdir -p "$V/valkey/lib" && cp -a /opt/valkeylibs/. "$V/valkey/lib/" 2>/dev/null
ls "$V/valkey/usr/local/bin"

echo "== Node =="
mkdir -p "$V/node"
cp -a /opt/node/bin "$V/node/"
[ -d /opt/node/lib ] && cp -a /opt/node/lib "$V/node/" 
du -sh "$V/node"

echo "== 总体积 =="
du -sh "$V"
tar -cf /root/vendor.tar -C /opt vendor
ls -lh /root/vendor.tar
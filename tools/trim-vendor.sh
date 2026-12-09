#!/usr/bin/env bash
# 按最终形态精简 vendor：删掉用不到的 vectors 扩展与开发文件，node 改成 .gz 随包
set -euo pipefail
V=/opt/vendor
PGLIB="$V/pg/usr/lib/postgresql/14/lib"

rm -f "$PGLIB/vectors.so"
rm -rf "$PGLIB/bitcode" "$PGLIB/pgxs" "$V/pg/usr/include" "$V/pg/usr/share/doc" 2>/dev/null || true

if [ -f "$V/node/bin/node" ] && [ ! -f "$V/node/bin/node.gz" ]; then
  gzip -9 -c "$V/node/bin/node" > "$V/node/bin/node.gz"
  rm -f "$V/node/bin/node"
fi
rm -rf "$V/node/lib" 2>/dev/null || true

echo "=== 精简后"
du -sh "$V"/* | sort -h
echo "合计 $(du -sh "$V" | cut -f1)"
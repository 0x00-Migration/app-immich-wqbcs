#!/usr/bin/env bash
# 精简 vendor：去掉与 Immich 无关的扩展与开发文件；测试 node 能否 strip 到 100MB 以下
set -uo pipefail
S=/tmp/striptest
mkdir -p "$S"
cp /opt/vendor/node/bin/node "$S/node"
echo "原大小: $(du -h "$S/node" | cut -f1)"
command -v strip || apt-get install -y binutils >/dev/null 2>&1 || true
strip --strip-all "$S/node" 2>/dev/null || strip -s "$S/node" 2>/dev/null || echo "strip 失败"
echo "strip 后: $(du -h "$S/node" | cut -f1)"
"$S/node" --version 2>&1 | head -2
echo "=== 精简 pg"
du -sh /opt/vendor/pg/usr/lib/postgresql/14/lib/vectors.so /opt/vendor/pg/usr/lib/postgresql/14/lib/bitcode /opt/vendor/pg/usr/lib/postgresql/14/lib/pgxs 2>/dev/null
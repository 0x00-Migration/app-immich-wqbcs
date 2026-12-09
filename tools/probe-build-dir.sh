#!/usr/bin/env bash
B=/root/immich-build/rootfs/build
ls -la "$B"
echo "=== geodata"
du -sh "$B/geodata"; ls "$B/geodata"
echo "=== plugins"
find "$B/plugins" -maxdepth 3 2>/dev/null | head -20
echo "=== lock"
cat "$B/build-lock.json" 2>/dev/null | head -5
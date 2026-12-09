#!/usr/bin/env bash
ls -l /root/out/node_modules/@immich/ 2>&1
echo "=== packages"
ls /root/immich/packages/ 2>&1
echo "=== each"
for d in /root/immich/packages/*/; do
  echo "$(basename "$d"): $(ls "$d" | tr '\n' ' ')"
done
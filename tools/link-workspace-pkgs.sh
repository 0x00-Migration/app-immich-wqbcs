#!/usr/bin/env bash
echo "=== server deps"
grep -n '@immich/' /root/out/package.json
echo "=== link them"
for p in plugin-sdk plugin-core sdk; do
  rm -rf "/root/out/node_modules/@immich/$p"
  mkdir -p "/root/out/node_modules/@immich/$p"
  cp -r "/root/immich/packages/$p/dist" "/root/immich/packages/$p/package.json" "/root/out/node_modules/@immich/$p/" 2>/dev/null
  [ -f "/root/immich/packages/$p/plugin-sdk.mjs" ] && cp "/root/immich/packages/$p/plugin-sdk.mjs" "/root/out/node_modules/@immich/$p/"
  echo "  $p: $(ls /root/out/node_modules/@immich/$p | tr '\n' ' ')"
done
echo "=== other @immich refs in dist"
grep -rhoE '@immich/[a-z-]+' /root/out/dist | sort -u
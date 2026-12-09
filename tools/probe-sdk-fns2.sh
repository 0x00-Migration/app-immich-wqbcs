#!/usr/bin/env bash
F=/root/immich/packages/sdk/build/fetch-client.js
echo "=== thumbnail 相关"
grep -n "thumbnail" "$F" | head -12
echo "=== albums/{id}/users 相关"
grep -n "albums/\${encodeURIComponent(id)}/user" "$F" | head -12
echo "=== uploadAsset 的 DTO 形状"
grep -n "AssetMediaCreateDto" -A 40 /root/immich/packages/sdk/build/fetch-client.d.ts | head -60
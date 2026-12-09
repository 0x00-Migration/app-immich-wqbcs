#!/usr/bin/env bash
F=/root/immich/packages/sdk/build/fetch-client.js
for fn in signUpAdmin login uploadAsset createUserAdmin getAllAlbums createAlbum updateAlbumUsers getTimeBuckets getTimeBucket getAssetInfo getAssetThumbnail playAssetVideo searchUsersAdmin; do
  echo "===== $fn"
  awk -v f="export function $fn" 'index($0,f)==1{p=1} p{print} p&&/^}/{exit}' "$F" | head -30
done
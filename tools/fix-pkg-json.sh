#!/usr/bin/env bash
# 去掉构建时写进 package.json 的绝对 file: 依赖，改成普通版本号（依赖已实体化到 node_modules）
sed -i -E 's#"@immich/plugin-sdk": "[^"]*"#"@immich/plugin-sdk": "0.0.0"#' /root/out/package.json
grep -n '@immich/' /root/out/package.json
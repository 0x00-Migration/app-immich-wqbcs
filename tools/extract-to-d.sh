#!/usr/bin/env bash
# 把 /opt/stage 直接流式解到 Windows 仓库目录（不留大临时文件）
set -euo pipefail
DEST=/mnt/d/xinjian/contributions/app-immich-wqbcs
rm -f /tmp/stage-done /tmp/stage.log
{
  echo "开始 $(date -Is)"
  tar -C /opt/stage -cf - vendor upstream | tar -C "$DEST" -xf -
  echo "完成 $(date -Is)"
  touch /tmp/stage-done
} >> /tmp/stage.log 2>&1
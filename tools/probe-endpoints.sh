#!/usr/bin/env bash
cd /root/out/dist/controllers
for f in auth.controller.js asset.controller.js album.controller.js timeline.controller.js user.controller.js sharing.controller.js; do
  [ -f "$f" ] || continue
  echo "===== $f"
  grep -nE "^\s*(Post|Get|Put|Delete|Patch)\('" "$f" | sed -E "s/^([0-9]+):\s*/  \1 /" | head -40
done
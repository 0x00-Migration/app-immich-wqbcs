#!/usr/bin/env bash
D=/root/out/dist/controllers
for f in auth album asset timeline; do
  echo "===== $f"
  grep -nE "\.(Post|Get|Put|Patch)\(|[A-Za-z]\.(Post|Get|Put|Patch)\(\s*'" "$D/$f.controller.js" 2>/dev/null \
    | sed -E "s/^([0-9]+):.*/\1: &/" | head -40
done
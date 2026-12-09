#!/usr/bin/env bash
set -uo pipefail
echo "ping: $(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18080/api/server/ping)"
for p in /api/open-api /api/openapi /api/docs /api/.well-known/openapi.json; do
  echo "$p -> $(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18080$p)"
done
pgrep -af "src/server.ts" | head -3
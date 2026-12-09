#!/usr/bin/env bash
# 从运行中的实例取 OpenAPI，列出我们需要的端点
set -uo pipefail
curl -s http://127.0.0.1:18080/api/open-api -o /root/openapi.json
echo "大小: $(du -h /root/openapi.json | cut -f1)"
python3 - <<'PY'
import json
d=json.load(open('/root/openapi.json'))
paths=d.get('paths',{})
keys=['auth/admin-sign-up','auth/login','auth/validateToken','users','albums','assets','timeline','shared-links','server-info','api-keys']
for p in sorted(paths):
    if any(k in p for k in keys):
        print(p, list(paths[p].keys()))
PY
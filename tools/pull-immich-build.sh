#!/usr/bin/env bash
# 从官方 immich-server 镜像中取出运行时资源：/build/{geodata,plugins,build-lock.json}
# 只用 curl + tar，不需要 docker/podman。
set -euo pipefail
IMAGE="immich-app/immich-server"
TAG="v3.4.2"
WORK=/root/immich-build
mkdir -p "$WORK/layers" "$WORK/rootfs"

TOKEN=$(curl -fsSL "https://ghcr.io/token?scope=repository:${IMAGE}:pull&service=ghcr.io" | sed -E 's/.*"token":"([^"]+)".*/\1/')
echo "token 长度: ${#TOKEN}"

ACCEPT='application/vnd.oci.image.index.v1+json,application/vnd.docker.distribution.manifest.list.v2+json,application/vnd.oci.image.manifest.v1+json,application/vnd.docker.distribution.manifest.v2+json'
curl -fsSL -H "Authorization: Bearer $TOKEN" -H "Accept: $ACCEPT" \
  "https://ghcr.io/v2/${IMAGE}/manifests/${TAG}" -o "$WORK/index.json"

# 如果返回的是 index，挑 amd64
if grep -q '"manifests"' "$WORK/index.json"; then
  DIGEST=$(python3 - "$WORK/index.json" <<'PY'
import json,sys
d=json.load(open(sys.argv[1]))
for m in d["manifests"]:
    p=m.get("platform",{})
    if p.get("architecture")=="amd64" and p.get("os")=="linux":
        print(m["digest"]); break
PY
)
  echo "amd64 manifest: $DIGEST"
  curl -fsSL -H "Authorization: Bearer $TOKEN" -H "Accept: $ACCEPT" \
    "https://ghcr.io/v2/${IMAGE}/manifests/${DIGEST}" -o "$WORK/manifest.json"
else
  cp "$WORK/index.json" "$WORK/manifest.json"
fi

python3 - "$WORK/manifest.json" > "$WORK/layers.txt" <<'PY'
import json,sys
d=json.load(open(sys.argv[1]))
print("\n".join(l["digest"] for l in d["layers"]))
PY

echo "层数: $(wc -l < "$WORK/layers.txt")"
i=0
while read -r dg; do
  i=$((i+1))
  f="$WORK/layers/$(printf '%02d' $i).tar.gz"
  [ -s "$f" ] || curl -fsSL -H "Authorization: Bearer $TOKEN" "https://ghcr.io/v2/${IMAGE}/blobs/${dg}" -o "$f"
  echo "  层 $i $(du -h "$f" | cut -f1)"
done < "$WORK/layers.txt"

echo "== 只解出 /build =="
for f in "$WORK"/layers/*.tar.gz; do
  tar -xzf "$f" -C "$WORK/rootfs" --wildcards --no-anchored 'build/*' 2>/dev/null || true
done
echo "  $(du -sh "$WORK/rootfs/build" | cut -f1)"
find "$WORK/rootfs/build" -maxdepth 2 | head -20
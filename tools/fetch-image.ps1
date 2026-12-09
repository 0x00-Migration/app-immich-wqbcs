# 从 ghcr.io 匿名拉取镜像并解出根文件系统，用于把官方二进制随包分发。
# 用法：pwsh -File tools/fetch-image.ps1 -Image immich-app/postgres -Tag 14-vectorchord0.4.3-pgvectors0.2.0 -Out vendor/pgsql-root
param(
  [Parameter(Mandatory = $true)][string]$Image,
  [Parameter(Mandatory = $true)][string]$Tag,
  [Parameter(Mandatory = $true)][string]$Out
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$registry = 'https://ghcr.io'
$token = (Invoke-RestMethod "$registry/token?scope=repository:$($Image):pull&service=ghcr.io").token
$auth = @{ Authorization = "Bearer $token" }
$acceptIndex = 'application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json'
$acceptManifest = 'application/vnd.oci.image.manifest.v1+json, application/vnd.docker.distribution.manifest.v2+json'

# 1) 解析平台清单，取 linux/amd64
$idx = Invoke-RestMethod "$registry/v2/$Image/manifests/$Tag" -Headers ($auth + @{ Accept = $acceptIndex })
if ($idx.manifests) {
  $amd64 = $idx.manifests | Where-Object { $_.platform.os -eq 'linux' -and $_.platform.architecture -eq 'amd64' } | Select-Object -First 1
  if (-not $amd64) { throw "manifest 中没有 linux/amd64" }
  $digest = $amd64.digest
} else {
  $digest = $idx.config.digest -replace '^sha256:', 'sha256:'
  $digest = (Invoke-RestMethod "$registry/v2/$Image/manifests/$Tag" -Headers ($auth + @{ Accept = $acceptManifest })).config.digest
  $digest = $Tag
}

# 2) 取层清单
$manifest = Invoke-RestMethod "$registry/v2/$Image/manifests/$digest" -Headers ($auth + @{ Accept = $acceptManifest })
$layers = $manifest.layers
Write-Host "镜像 $Image`:$Tag → $($layers.Count) 层，共 $([math]::Round((($layers | Measure-Object size -Sum).Sum/1MB),1)) MB"

# 3) 逐层下载并解压（OCI 层按顺序叠加，tar 直接覆盖即可）
New-Item -ItemType Directory -Force -Path $Out | Out-Null
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("img-" + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
$i = 0
foreach ($layer in $layers) {
  $i++
  $blob = Join-Path $tmp 'layer.tar.gz'
  $url = "$registry/v2/$Image/blobs/$($layer.digest)"
  Write-Host ("  [{0}/{1}] {2:N1} MB {3}" -f $i, $layers.Count, ($layer.size/1MB), $layer.digest.Substring(7,12))
  curl.exe -fsSL -H "Authorization: Bearer $token" -o $blob $url
  if ($LASTEXITCODE -ne 0) { throw "下载失败：$($layer.digest)" }
  tar.exe -xzf $blob -C $Out --force-local 2>$null
  if ($LASTEXITCODE -ne 0) { throw "解压失败：$($layer.digest)" }
  Remove-Item $blob -Force
}
Remove-Item $tmp -Recurse -Force
Write-Host "完成 → $Out"
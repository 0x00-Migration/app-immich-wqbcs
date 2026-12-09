# 在 Windows 上容错解出 Linux 镜像根文件系统：符号链接/设备节点创建失败不中断，只统计跳过数。
# 用法：pwsh -File tools/extract-image.ps1 -Image immich-app/postgres -Tag <tag> -Out vendor/pgsql-root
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

$idx = Invoke-RestMethod "$registry/v2/$Image/manifests/$Tag" -Headers ($auth + @{ Accept = $acceptIndex })
$amd64 = $idx.manifests | Where-Object { $_.platform.os -eq 'linux' -and $_.platform.architecture -eq 'amd64' } | Select-Object -First 1
if (-not $amd64) { throw 'manifest 中没有 linux/amd64' }

$manifest = Invoke-RestMethod "$registry/v2/$Image/manifests/$($amd64.digest)" -Headers ($auth + @{ Accept = $acceptManifest })
$layers = $manifest.layers
$total = ($layers | Measure-Object size -Sum).Sum
Write-Host ("镜像 {0}:{1} → {2} 层 / {3:N1} MB" -f $Image, $Tag, $layers.Count, ($total / 1MB))

New-Item -ItemType Directory -Force -Path $Out | Out-Null
$cache = Join-Path (Split-Path $Out -Parent) '.layers'
New-Item -ItemType Directory -Force -Path $cache | Out-Null

$i = 0
$skipped = 0
foreach ($layer in $layers) {
  $i++
  $blob = Join-Path $cache ($layer.digest.Substring(7, 16) + '.tar.gz')
  if (-not (Test-Path $blob) -or (Get-Item $blob).Length -ne $layer.size) {
    Write-Host ("  [{0}/{1}] 下载 {2:N1} MB" -f $i, $layers.Count, ($layer.size / 1MB))
    curl.exe -fsSL -H "Authorization: Bearer $token" -o $blob "$registry/v2/$Image/blobs/$($layer.digest)"
    if ($LASTEXITCODE -ne 0) { throw "下载失败 $($layer.digest)" }
  }
  # 容错解压：符号链接、设备节点在 Windows 上会失败，忽略即可（我们只用普通文件）
  $proc = Start-Process -FilePath 'tar.exe' -ArgumentList @('-xzf', $blob, '-C', $Out) -NoNewWindow -Wait -PassThru -RedirectStandardError (Join-Path $cache 'tar.err')
  if ($proc.ExitCode -ne 0) {
    $errs = Get-Content (Join-Path $cache 'tar.err') -ErrorAction SilentlyContinue
    $skipped += ($errs | Select-String -Pattern "Can't create|Cannot").Count
  }
}

Write-Host ("完成 → {0}（跳过的链接/特殊文件：{1} 项）" -f $Out, $skipped)
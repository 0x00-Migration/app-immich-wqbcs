# tools/ 里的脚本怎么用

这里的脚本只在**准备随包产物**时用一次，运行期不参与启动（应用启动只读 `vendor/`、`upstream/`、`src/`）。
顺序基本就是下面这个链路，每一步都可以单独重跑，产物落在原处、幂等覆盖。

## 1. 取上游代码与镜像

| 脚本 | 作用 |
|---|---|
| `fetch-image.ps1` / `extract-image.ps1` | Windows 侧从 `ghcr.io` 直接取镜像层并展开（不走 docker），用于拿到 PostgreSQL、Valkey、geodata |
| `fetch-openapi.sh` | 从运行中的 Immich 拉 `openapi.json`，用来核对页面动作真正打的接口 |
| `extract-ffmpeg.sh`、`get-static-ffmpeg.sh`、`fix-ffmpeg-libs.sh` | 取静态 ffmpeg/ffprobe 并补齐它自己的依赖 |

## 2. 组装 vendor/（随包二进制）

| 脚本 | 作用 |
|---|---|
| `assemble-vendor.sh` | 把上面取到的 PG、Valkey、Node、ffmpeg 归到 `vendor/` 下，形成运行期目录结构 |
| `resolve-syslibs.sh` | 反推这些二进制的 `NEEDED` 闭包，把目标系统（Dopame）缺的系统库收进 `vendor/syslibs` |
| `patch-rpath.sh` | 给每个 ELF 写 `$ORIGIN` 相对 RPATH，替掉容易污染子进程的 `LD_LIBRARY_PATH` |
| `assemble-build-data.sh` | 组装 Immich 启动时要读的 `build-data`（geodata、模板等） |

## 3. 构建上游产物

| 脚本 | 作用 |
|---|---|
| `build-immich.sh` | 在 Linux 侧 `bun install` + 构建 server（`dist`）与 web（`web/build`），并把 node_modules 里运行期要用的包摊平 |
| `flatten-deps.sh`、`hoist-deps.sh`、`link-workspace-pkgs.sh`、`fix-pkg-json.sh` | 处理 pnpm workspace 的符号链接与包元数据，让产物能在没有 pnpm 的机器上直接跑 |

## 说明

- 这些脚本在验证阶段用得更多：早期用来探查接口、对比镜像层、验证 VectorChord 能否在目标系统加载的那些一次性脚本没有保留——留着只会让仓库看起来比实际复杂。
- 需要重新做一遍随包产物时，按上面三节顺序执行；每一步的产物都能用 `bun run verify` 与 `scripts/smoke.ts` 复验。
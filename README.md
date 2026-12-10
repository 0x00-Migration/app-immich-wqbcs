# Immich for Dopame OS

把 [Immich](https://github.com/immich-app/immich) 完整搬到 Dopame OS：照片与视频的上传、缩略图与转码、时间线、EXIF、相册与共享，全部随包运行，不依赖外网、不套远程网页壳。

装完打开就是一个能用的私人相册：第一次进来自建管理员，之后正常登录、传图、看时间线、建相册、分享给另一个账号。

**验收速览**（细节都在下面「Checking the core features」与「验证记录」）：

| 你要确认的事 | 一条命令 / 一处证据 |
|---|---|
| 四条核心功能是否真能用 | `BASE=http://127.0.0.1:<port> FFMPEG=<bundle>/vendor/ffmpeg/ffmpeg bun scripts/smoke.ts` → **11/11 通过**（建 admin、传图传视频、缩略图+播放、EXIF、相册共享、动作回归、前端资源、WebSocket） |
| 一次装好、数据不丢、跑得稳 | 真机上空数据目录首装 → 11/11；完全退出再打开 → 11/11；运行中 `kill -9` PostgreSQL → 自愈后仍 11/11（「验证记录」表） |
| 总管能不能调用 | `acde.config.jsonc` 声明 5 个动作，`bun run actions:check` 双向校验，`tools/verify-page-actions.ts` 在真机上把五个动作真跑一遍（5/5） |
| 有没有引入外网依赖 | 冒烟第 9 项：首页引用的 67 个资源全部本地可达、无外链 |
| 有没有说实话 | 「已知问题」11 条，含 ML 关闭、无 SMTP、无外链分享、Windows 产物丢执行位、`glibc ≥ 2.38` |

## Upstream

| 项 | 值 |
|---|---|
| 项目 | immich-app/immich |
| 版本 | **v3.4.2**（commit `b6b4b80df113656bfa4872cab31c7319e89438a9`） |
| 许可证 | AGPL-3.0（见仓库根目录 `LICENSE`，本仓库改动以同一许可证发布） |
| 来源 | `https://codeload.github.com/immich-app/immich/tar.gz/refs/tags/v3.4.2` |
| 校验 | sha256 `035151c34a9fec72b40779bb8122bf4c2f9c420c11d1cc0f4e54801f300e6200` |

版本与二进制来源全部记录在 `upstream.lock`，字段可直接用于复现。

> 本仓库**不用 git submodule**，而是把该 tag 的源码解到 `upstream/`，并把构建产物（`server/dist`、`server/node_modules`、`web/build`）一并入库。原因：Dopame 的 `acdev build` 只做文件拷贝、不跑构建链，验收机也不保证能连 GitHub 拉子模块。上游源码逐字未改，见下一节。

## Changes

**上游源码一行未改**，因此没有 `patches/` 补丁。所有改动都在上游目录之外，属于新增的适配层：

| 新增 | 作用 |
|---|---|
| `acde.config.jsonc` | 应用声明：入口 `/`、后端 `src/server.ts`、`backend.files`、5 个 `actions`、`heapMb: 1024` |
| `src/paths.ts` | 全项目唯一的路径来源：数据目录（cwd）、socket 目录、媒体库、随包二进制 |
| `src/config.ts` | 三个服务的连接方式：PG 走 AF_UNIX、Valkey 走 127.0.0.1 随机端口、Immich 绑 127.0.0.1 |
| `src/bootstrap.ts` | 首启引导：建目录、`initdb`、建角色/库、装 `vector` + `vchord` 扩展 |
| `src/runtime/programs.ts` | 每个服务的启动参数与就绪判据（`pg_isready` / 真实 `PING` / `/api/server/ping`） |
| `src/runtime/supervisor.ts` | 进程编排：就绪轮询、指数退避重启、`SIGTERM → SIGKILL` 优雅关停、每服务独立日志（单个日志超过 16MB 自动滚成 `.1`，长跑不会写满磁盘） |
| `src/runtime/node-runtime.ts` | 首启把 `vendor/node/bin/node.gz` 解到数据目录（单文件上限所致，见"已知问题"） |
| `src/server.ts` | 唯一对外入口：同源反代 `/api/*`、把带 `Upgrade` 的请求透传成 WebSocket、托管前端产物、未就绪时输出状态页；对 Immich 无条件引用的 `/custom.css`、`/custom.js` 给空实现，避免页面里两条 404 |
| `src/page/actions.js` | 页面侧动作实现（总管可调用的 5 个函数） |
| `src/page/action-names.ts` | 5 个动作名的唯一真源，供启动自检与 `actions:check` 共用 |
| `native/pgpathshim.c` | `LD_PRELOAD` 路径垫片：把 PG 写死的 `/usr/share/postgresql`、`/usr/lib/postgresql/14` 重写到包内路径，免 root、免 mount、免 ptrace |
| `vendor/syslibs/` | 随包的 37 个系统级共享库（ICU、OpenSSL、Kerberos/LDAP、systemd、zstd…），Dopame 上系统不提供 |
| `tools/patch-rpath.sh` | 给 PG / Valkey 的全部二进制写入 `$ORIGIN` 相对 `RPATH`，替代全局 `LD_LIBRARY_PATH` |
| `tools/resolve-syslibs.sh` | 用 `objdump -p` 递归求共享库闭包，避免手写清单漏库 |

为什么需要那个垫片：PostgreSQL 的二进制把安装前缀编死在里面，`postgresql.conf.sample` 还是个指向上级的符号链接。垫片拦截 `open/stat/realpath/...` 把这两个前缀改写到 `vendor/pg` 之下，于是 PG 可以在任意目录下以普通用户身份跑。

为什么依赖库用 `RPATH` 而不用 `LD_LIBRARY_PATH`：Dopame 是 NixOS 派生系统，`libicu`、`libssl`、`libkrb5` 这些都不在加载器默认路径里，必须随包带。但**不能全局设 `LD_LIBRARY_PATH`**——`initdb` 会 fork `/bin/sh`，环境变量会被继承，随包的 Debian 版 `readline` 一遮蔽系统 `readline`，系统的 `sh` 就报 `undefined symbol: rl_completion_rewrite_hook`，`initdb` 直接失败。改成给每个二进制写 `$ORIGIN` 相对的 `RPATH` 后，只有目标二进制自己看到这些库，任何子进程环境都干净。

`upstream/server/node_modules/exiftool-vendored.pl/bin/exiftool` 需要可执行位。归档/复制流程会丢 755，因此 `src/bootstrap.ts` 每次启动都会把 PG、Valkey、ffmpeg、exiftool 这几处对齐成 `0755`（幂等），并把补了几个文件写进日志——不依赖打包环节正确。

## Services

全部随包，**不需要现场安装任何东西**，也不需要联网。

| 服务 | 版本 | 通信方式 |
|---|---|---|
| PostgreSQL | 14.19（Debian 14.19-1.pgdg12+1），含 `vchord 0.4.3`、`vector 0.8.1` | **AF_UNIX socket**：`listen_addresses` 置空，socket 落在 `$ACDE_APP_SOCKETS`（平台没给时退回 `<数据目录>/sockets`），文件名 `.s.PGSQL.<port>`，port 启动时取空闲端口 |
| Valkey | 9.2.2 | 只讲 TCP，因此绑 `127.0.0.1` 上的**启动时随机空闲端口**，外部不可达 |
| Immich server / microservices | 3.4.2（同一个 bundle，`dist/main.js` 同时拉起 API 与后台任务） | 绑 `127.0.0.1` 随机端口，由后端反代成同源 `/api/*` |
| Node 运行时 | 22.20.0 | 子进程，跑 Immich 的 NestJS |
| ffmpeg / ffprobe | 7.0.2 静态构建 | 子进程，做缩略图与视频转码；静态链接，不依赖系统库 |
| exiftool | 13.x（随 `exiftool-vendored.pl`） | 子进程，读照片与视频的 EXIF/元数据 |
| geodata | 随包 55MB | 反向地理编码用的城市与国家数据 |

**对外只有一个 HTTP 入口**：页面与接口同源，浏览器里只看到 `/` 和 `/api/*`。PG、Valkey、Immich 本体都不对页面暴露端口。

## 安装

1. 把本仓库作为一个应用交给 Dopame（`acdev build` → 安装），不需要额外装 PostgreSQL、Redis、ffmpeg。
2. 打开 Immich。首次启动会在后台做几件事，页面此时显示"Immich 正在启动"并列出各服务状态：解出 Node 运行时 → `initdb` → 建角色与库 → 装 `vector`/`vchord` → 起 Valkey → 起 Immich 并自动跑数据库迁移。
3. 迁移完成、`/api/server/ping` 返回 `pong` 后，页面自动进入 Immich 的注册页，填写邮箱、密码、姓名即为管理员。

首次启动要把 `initdb`、角色与库、`vector`/`vchord` 扩展、Immich 的 61 个迁移跑完。**我们只在软件模拟（QEMU TCG）的 Dopame 上量过：3–7 分钟**；带硬件虚拟化的机器没有实测数据，不给数字。之后再打开约 2–5 分钟（大部分是 NestJS 装配与迁移校验）。期间页面显示状态页，不是白屏。

所有落盘数据都在应用数据目录（进程的当前工作目录）下：

```
pg/        PostgreSQL 数据目录（含向量索引）
media/     Immich 媒体库（原图、缩略图、转码后的视频）
upload/    上传落地目录
logs/      每个服务一个日志文件
sockets/   AF_UNIX socket（平台下为 $ACDE_APP_SOCKETS）
runtime/   解出来的 Node 可执行文件
```

备份 = 备份这个目录；换机 = 把它整体带过去。

**一个前提**：这个目录必须由运行应用的用户自己拥有、可写。若安装方先把空目录建好用别的账号持有，`initdb` 与解 Node 运行时会以 `EACCES` 失败（真机上就是这么撞的：`mkdir …/runtime` 被拒）。正常由平台安装的流程不会遇到，但自己手动摆目录时要注意。这类失败现在会显示在状态页上（HTTP 先起来、初始化失败再抛，页面写清是哪一步被拒），不再只剩一行进程退出。

## 使用

登录后就是标准的 Immich 界面：上传、时间线、相册、共享、地图、搜索都在。差别只有一处——**分享不用邮箱邀请**，直接在相册里加另一个账号（平台内没有 SMTP，邀请邮件发不出去）。

退出应用不会丢数据：PG、Valkey、媒体文件全在上面那些目录里，重新打开直接接着用。

## Checking the core features

四条都在本机干净数据目录上跑通过（`scripts/smoke.ts`，一条命令全验）：

1. **首次启动创建 admin**
   打开应用 → 等状态页过去 → 出现注册页 → 填邮箱/密码/姓名 → 进入图库，右上角是管理员账号。
   判据：`POST /api/auth/admin-sign-up` 返回 `accessToken`；第二次启动该接口返回 400（说明已初始化），登录正常。

2. **上传照片和一个视频；缩略图出现，视频能播放**
   点上传，选一张 JPEG 和一段 MP4 → 时间线里出现两个方块，视频封面有画面 → 点开视频能播（有进度条、能拖）。
   判据：两张缩略图都返回 `image/webp`；视频原片支持 `Range`（206）；`/api/assets/<id>/video/playback` 返回 `video/mp4`。

3. **浏览时间线并看到 EXIF**
   时间线按月分桶，滚到拍摄月份能看到刚传的图 → 打开详情，右侧信息面板显示拍摄时间、相机、尺寸。
   判据：`/api/timeline/buckets` 有桶，桶里有资产，`/api/assets/<id>` 的 `exifInfo.dateTimeOriginal` 与上传时给的拍摄时间一致。

4. **创建相册并分享给另一个用户**
   相册 → 新建 → 起名 → 加图 → 相册设置里添加另一个账号（先由管理员在"用户管理"里建好） → 用那个账号登录，在"与我共享"里能看到这个相册和里面的图。
   判据：被分享者调 `/api/albums?isShared=true` 能看到该相册，`assetCount` 与放入数量一致。

一条命令重跑全部四条：

```bash
BASE=http://127.0.0.1:18080 FFMPEG=vendor/ffmpeg/ffmpeg bun scripts/smoke.ts
```

脚本会用随包 ffmpeg 现场生成一张 JPEG 和一段 2 秒 H.264/AAC MP4，上传、等缩略图、验 EXIF、建相册、换被分享者身份读相册，最后再打一遍总管动作依赖的接口、核对动作脚本注入、把首页引用的每个 JS/CSS/字体真取一遍，并真正握一次 WebSocket；全部基于真实响应判定，**11 个检查项全绿才算通过**（`0` 服务存活、`1–6` 四条核心功能、`7–8` 总管动作回归、`9` 前端资源自检、`10` 实时通道连通）。

## 验证记录

下面每条都是在仓库当前 commit 上实际跑过的，不是设计意图。**表里早期的 `9/9`、`10/10` 是当时脚本的项数**（前端资源自检、WebSocket 握手是后来才加的），现在跑同一个脚本是 `11/11`；数字按当时的脚本记，不改写成 11/11。

| 检查 | 环境 | 命令 | 结果 |
|---|---|---|---|
| 应用声明合法 | Windows | `acdev check` | `ok: immich-dopame, app`；`ok: windows (desktop, standalone)` |
| 类型检查 | Windows | `bun run typecheck` | 无输出（`tsc --noEmit` 严格模式通过） |
| 代码规范 | Windows | `bun run lint` | 20 个文件，0 error（仅 biome 的 schema 版本提示） |
| 动作声明与实现一致 | Windows | `bun run actions:check` | 「5 个动作，声明与实现一致」 |
| 组合门禁 | Windows | `bun run verify` | 全绿（biome + tsc + acdev check + actions:check） |
| **四条核心功能端到端** | **Dopame 26.11 真机** | `BASE=http://127.0.0.1:2293 bun scripts/smoke.ts` | **9/9 通过** |
| 干净目录首装 | Dopame 真机 | 空目录启动 + 全流程冒烟 | 从零 `initdb` → 全量迁移 → 就绪，`ping` 200，**冒烟 9/9 通过** |
| 二次启动数据留存 | Dopame 真机 | 杀进程后同一数据目录重启 | 日志 `PG 集群已存在`，账号、原图、缩略图都在，**冒烟再次 9/9**，时间线累计到 6 项 |
| 动作依赖接口回归 | Dopame 真机 | `smoke.ts` 第 8 步 | 统计 / 检索 / 用户列表 / 相册列表四个接口全部返回到预期结构 |
| 页面动作脚本注入 | Dopame 真机 | `smoke.ts` 第 8 步 | 首页带 `<script src="/__dopame/actions.js">`，脚本 200 且五个动作名齐备 |
| **前端资源齐全且不依赖外网** | **Dopame 26.11 真机** | `smoke.ts` 第 9 步 | 首页引用的 **67 个** JS/CSS/字体全部 200 且 MIME 正确，无一条外网引用；顺带把 Immich 无条件引用的 `/custom.css`、`/custom.js` 由后端补成空实现，页面控制台不再有 404 |
| 缺失静态资源返回 404 | Windows | 请求不存在的 `/assets/x.js` | 返回 404，不再把 `index.html` 当 JS 返回 |
| **构建产物形态可用** | **Dopame 26.11 真机** | `bun build src/server.ts --outfile backend/server.js` 造出 `acdev build` 的布局后启动 | 就绪 `ping` 200，动作脚本按 `backend/src/page/actions.js` 命中，**冒烟 9/9** |
| **干净目录 + 构建产物形态首装** | **Dopame 26.11 真机** | 全新空目录、空端口、产物布局启动，直接跑冒烟 | 就绪 360s，**冒烟 9/9**（首启建 admin、上传、缩略图/播放、EXIF、相册共享全过） |
| **真 `acdev build` 产物首装** | **Dopame 26.11 真机** | 把 `acdev build` 打出的 `.acde/backend` 原样搬到真机，空目录起 `backend/src/server.js` | 就绪 270s，**冒烟 9/9** |
| **真产物二次启动（数据留存）** | **Dopame 26.11 真机** | 同一数据目录再起一次 | 日志 `PG 集群已存在` + `已清理残留的 postmaster.pid`，就绪 230s，时间线仍是 4 项，**冒烟 9/9** |
| **运行中把 PostgreSQL 打成 SIGKILL** | **Dopame 26.11 真机** | `pkill -9 -x postgres` | 1 秒内自动重启并做完 crash recovery（`redo done`→`ready to accept connections`），`/api/server/ping` 全程 200；随后 **冒烟 9/9**，时间线 6 项，数据无丢失 |
| **平台 socket 目录契约** | **Dopame 26.11 真机** | `ACDE_APP_SOCKETS=<深层目录>` 启动，检查 socket 落点 | PG 的 `.s.PGSQL.<port>` 只出现在平台给的目录里，`<数据目录>/sockets` 为空，不往 TCP 上开；冒烟 **9/9** |
| **总管动作真跑（不只是声明）** | **Dopame 26.11 真机** | `BASE=http://127.0.0.1:2305 bun tools/verify-page-actions.ts`：把 `src/page/actions.js` 放进模拟宿主，真登录拿 Cookie，五个动作按真实参数逐个调用 | **5/5 通过**：`library_summary` 421ms、`find_assets` 184ms、`create_album` 940ms、`share_album` 644ms、`upload_from_url` 763ms；相册回读 1 项 / 成员 2 个；上传动作的进度回调 `10%→60%→100%` 都触发（补完 `outputSchema` 后用同一脚本再跑一次仍是 5/5） |
| **实时通道（WebSocket）连通** | **Dopame 26.11 真机** | `smoke.ts` 第 10 步：真连 `ws://<入口>/api/socket.io/?EIO=4&transport=websocket` | 反代把带 `Upgrade: websocket` 的 `/api/*` 请求透传给 Immich 内部端口（带 Cookie、双向搬帧、未连上时排队），收到 engine.io 首帧 `0{"sid":…}`，页面不再显示"连接断开" |
| **最终产物 · 干净首次安装** | **Dopame 26.11 真机** | 用当前 commit 重新 `acdev build`，产物原样搬到空机器的空目录启动 | 就绪 180s，**10/10 全绿**（四条核心功能 + 动作回归 + 67 个前端资源） |
| **最终产物 · 完全退出再打开（清单第二遍）** | **Dopame 26.11 真机** | 优雅停掉进程、同一数据目录再起，再跑一遍完整清单 | 日志 `PG 集群已存在` + 清掉残留锁；账号、原图、缩略图、相册全在，时间线从 2 项累加到 4 项，**10/10 全绿** |
| **最终产物（本仓库 tip 构建）· 空目录首装** | **Dopame 26.11 真机** | `acdev build`（1723s）→ 产物搬到空机器、空数据目录、全新端口，起 `backend/src/server.js`，直接跑十一项 | 就绪约 5–6 分钟，**11/11 全绿**（首启建 admin、上传、缩略图/播放、EXIF、相册共享、动作回归、67 个前端资源、socket.io 握手） |
| **最终产物 · 完全退出再打开** | **Dopame 26.11 真机** | 优雅停掉进程、同一数据目录再起，再跑一遍完整清单 | 日志 `PG 集群已存在`；账号、原图、缩略图、相册全在，时间线从 2 项累加到 4 项，**11/11 全绿** |
| **起不来时页面说得出原因** | **Dopame 26.11 真机** | 把数据目录交给 root、用普通用户跑（制造 `EACCES`） | 旧版只留一行进程退出；现在 HTTP 先起来，状态页直接写出 `EACCES: permission denied, mkdir '<数据目录>/runtime'`，并列出三个服务都是 `idle` |
| **热态复跑（库里有存量数据）** | **Dopame 26.11 真机** | 同一数据目录连跑多轮后再跑一遍十一项 | **11/11 全绿**；此时库里 5 张照片、5 个视频、7 个相册，时间线/检索/统计都按真实增长的数据返回，不是只对空库首传有效 |
| **运行中把 PostgreSQL 打成 SIGKILL** | **Dopame 26.11 真机** | `pkill -9 -x postgres`（最终产物那次实例） | 8 秒后 `/api/server/ping` 仍是 200；`postgres.log` 走完 `redo starts` → `redo done` → `ready to accept connections`；随后十一项 **11/11 全绿**，库里数据无丢失 |
| **随包 exiftool 可执行位** | **Dopame 26.11 真机** | 用 `0666` 的 exiftool 跑上传 | 复现出缩略图任务 `EACCES` 无限重试（页面像卡死）；补 exec 位后**同一条冒烟 11/11**。启动时的 `ensureExecutables()` 已覆盖 `node_modules/exiftool-vendored.pl/bin` 整棵目录，改不动时打一条可照抄的 chmod 提示 |

真机实测数据（Dopame `BUILD_ID=26.11.20261121.2786a2a`，内核 `7.3.6 #1-NixOS SMP PREEMPT_RT`，QEMU TCG 软件模拟、无硬件虚拟化）：

- 首装（空数据目录）：`initdb` + 61 个迁移 + 解出 Node 运行时，到 `/api/server/ping` 返回 200 约 3–7 分钟
- 二次启动（已有数据）：约 2–5 分钟，其中绝大部分是 NestJS 装配与迁移校验
- 干净首装后的 `smoke.ts` 各步耗时（当时脚本是 9 项，前端自检是后加的）：`0.6s / 6.7s / 3.6s / 9.3s / 291s / 4.8s / 6.9s / 2.3s / 0.3s`（第 5 步在等缩略图，原因见下）
- 二次启动后的 `smoke.ts` 9 步耗时：`0.2s / 2.7s / 1.2s / 7.1s / 13.0s / 0.9s / 2.2s / 1.0s / 0.1s`
- 热态（数据齐、队列空闲）9 步耗时：`0.1s / 0.7s / 0.6s / 4.0s / 6.3s / 0.5s / 1.2s / 0.8s / 0.03s`
- 身份：以 UID 65534 的普通用户运行（PG 拒绝 root 启动，与真实安装一致）
- 最终产物（本仓库 tip 构建）两轮：空目录首装就绪约 5–6 分钟、二次启动约 3–4 分钟；十一项冒烟各跑一遍都全绿，首装那一遍因为要等 geodata 导入，缩略图那一步明显更慢

空库第一次启动时，Immich 的 microservices 会先把 22.9 万条 geodata 导入数据库（日志 `Successfully imported 229324 geodata records`）。在 QEMU TCG 软件模拟下这一步要 140 秒到十几分钟（取决于机器当时多忙），期间缩略图任务排在后面不动，所以首装后的第一次缩略图会明显变慢——这是上游首次初始化的固有行为，不是适配层的问题，二次启动不再导入。`scripts/smoke.ts` 为此先等任务队列空闲再上传，并把缩略图等待放宽到 900 秒、EXIF 等待放宽到 300 秒，避免把"机器慢"误判成"功能坏了"；真机上"有没有功能"和"机器快不快"必须是两个结论。

对应地，`immich-server` 的就绪判定从 10 分钟放宽到 30 分钟（`src/runtime/programs.ts`），等待期间每 30 秒在日志里打一次心跳，状态页每 5 秒自动刷新，慢机器上看到的是"还在初始化"，而不是一个莫名的失败页。上一次进程被强杀留下的 `postmaster.pid` 会在启动时按"PID 是否真的属于本数据目录"判定并清掉（`clearStalePgLock()`），否则 PG 会以 `lock file "postmaster.pid" already exists` 直接退出，看起来像应用坏了。

Windows 主机只用来编辑仓库与跑静态门禁：`initdb` 与 Unix domain socket 依赖 POSIX 语义，且包内二进制是 `linux-x64`。`acdev build` 在 Windows 上会因为符号链接与文件数量长时间挂住，真机构建与运行都以 Dopame guest 为准。

**宿主基线**：随包的 PostgreSQL/VectorChord 与 Valkey 9 取自官方镜像，二进制要求 `glibc ≥ 2.38`（Valkey 9 的二进制直接引用 `GLIBC_2.38` 符号，`libstdc++` 需要 `GLIBC_2.36`）。Dopame 满足这个基线，所以"装完即用"成立；更老的用户态（例如 Ubuntu 22.04 的 glibc 2.35）跑不起来，限制点在基座而不是适配层——真要下探，把取镜像那一步（`tools/fetch-image.ps1` + `tools/extract-image.ps1`）的 tag 换成更老的版本重新抽包即可，代价是多带一份 libc。这条是在云主机（Ubuntu 22.04）上实测撞出来的，不是推测。

## New features

原项目没有、本仓库新加的功能（都可独立验证）：

1. **应用内自愈与状态页**：任一服务挂掉会被自动重启（1s→2s→4s→8s，最多 5 次）；稳定运行超过 60 秒后再崩，重启预算清零，不会因为长跑期间偶发几次崩溃就放弃；首启失败则直接抛出并显示在状态页，不会一边报错一边在后台偷偷重试。起不来时页面直接显示是哪个服务、什么错误、日志在哪，而不是白屏。
   验证：`kill -9` 掉 `node dist/main.js` 进程，页面十几秒内恢复；故意改坏 `vendor/pg` 路径再启动，状态页会写出具体失败原因。
2. **单目录自包含的数据模型**：数据库、媒体、日志、socket、运行时全在应用数据目录内，备份与迁移就是拷目录。
   验证：把数据目录整体拷到另一台机器同一应用下，打开即为原样（同一账号、同一批照片）。
3. **总管动作层（5 个）**：见下节"Manager AI"，把图库读写能力直接暴露给总管，不需要模拟点击。分享动作指名了相册却找不到时会明确报错（不会退回到"随便挑一个相册"，避免把照片共享给错的人）；按 URL 上传时文件名会做百分号解码、非法字符替换与内容类型兜底，坏 URL 不会让上传半途失败。
   验证：`bun run actions:check` 双向校验声明与实现；`scripts/smoke.ts` 第 7 步真打动作依赖的四个接口，第 8 步核对首页注入了动作脚本且五个名字齐备；`tools/verify-page-actions.ts` 在真机上把五个动作**真跑一遍（5/5）**——真登录拿 Cookie、按真实参数调用、相册回读校验。
4. **页面动作注入而不改上游产物**：动作脚本由后端在返回 `index.html` 时注入、独立路径 `/__dopame/actions.js` 提供，上游 `web/build` 保持原样，升级 Immich 不会被覆盖。
   验证：`curl -s http://<host>/ | grep __dopame` 能看到注入的 `<script>`；`/__dopame/actions.js` 返回 200。
5. **扛得住"上次是被硬杀的"，也扛得住"打包之后路径变了"**：启动时清掉残留的 `postmaster.pid`（按 PID 是否真属于本数据目录判定，不误杀活着的实例）；首启就绪预算 30 分钟、每 30 秒打心跳、状态页每 5 秒自动刷新，慢机器上不会把"还在跑迁移"误判成"起不来"；`vendor/` 与页面动作脚本都按"候选路径里谁真的存在"定位，源码态（`src/` 的上一级）和 `acdev build` 产物（`backend/`）两种布局都能跑，不靠猜。
   验证：`kill -9` 掉 PG 与后端后直接再启动，日志出现「已清理残留的 postmaster.pid」，随后正常就绪；把 `acdev build` 的产物（`backend/src/server.js` + `backend/vendor` + `backend/upstream`）原样搬到真机启动，`ping` 200、动作脚本命中 `backend/src/page/actions.js`、冒烟 9/9（真机实测）。

## Manager AI

**可操作**：页面保持 Immich 原生的可访问语义（按钮是真实 `<button>`，上传框是真 `<input type="file">`，相册项带名称文本），没有为了迁移把界面换成 canvas 或 div 拼的假控件，总管读页面语义即可找到"上传、时间线、相册、共享"这几处入口，不依赖像素坐标。
需要说明的是：**我们自己在自动化的总管环境里点完整流程这件事没有实测过**（当前测试环境没有总管），所以不把它写成已验证结论；比"点得动"更稳的路径是下面这 5 个动作，它们直接调 Immich 的 HTTP 接口，不经过 DOM。

**可调用**：`acde.config.jsonc` 声明了 5 个动作，覆盖四条核心功能，页面里一一对应实现（`src/page/actions.js`，由 `scripts/check-actions.ts` 双向校验声明与实现一致）：

| 动作 | 覆盖的核心功能 | 参数 | 返回 |
|---|---|---|---|
| `library_summary` | 时间线总览（只读） | 无 | 照片数、视频数、月份跨度、相册数 |
| `find_assets` | 浏览时间线 / 查 EXIF | `query`、`takenAfter`、`takenBefore`、`limit` | 资产 id、文件名、类型、拍摄时间 |
| `create_album` | 创建相册 | `name`、`assetIds` | 相册 id、放入数量 |
| `share_album` | 分享给另一个用户 | `albumId` 或 `albumName`、`email` | 相册名、被分享者、成员列表 |
| `upload_from_url` | 上传照片/视频 | `url`、`fileName`、`takenAt` | 新资产 id、状态、字节数 |

动作跑在页面里，带的是当前登录用户的会话 Cookie，因此不需要把任何凭据交给外部进程；未登录时返回 `unauthenticated`，权限不足返回 `forbidden`，不会静默失败。

返回值遵循平台的 `ActionResult` 契约（`.acde-sdk/src/types/actions/index.d.ts`：成功 `{ ok: true, output }`，失败 `{ error: { code, message } }`），长任务（`upload_from_url`）会通过 `call.progress(done, text)` 报进度——这一点在真机那次验证里能看到 `10% → 60% → 100%` 三段回调。

## AI tools

构建与验证过程中用到的工具：

- **acdev CLI 1.2.3**：`check` / `build` / 安装与打包流程
- **Bun 1.4.5**：本仓库的 TS 运行时与脚本执行器（`scripts/smoke.ts`、`scripts/check-actions.ts`）
- **TypeScript 5.9 + Biome 2.3**：`tsc --noEmit` 严格类型检查与 lint（`bun run verify`）
- **官方镜像抽包脚本**（`tools/*.sh`）：用 `curl` + `tar` 直接从 `ghcr.io` 取 PostgreSQL/VectorChord、Valkey、geodata、核心插件的层，不经 docker
- **Dopame OS 真机（QEMU TCG）**：`acdev vm start` 在这台机器上会挂，改成手工 QEMU（`-accel tcg -cpu max`）启动同一份 `disk.qcow2`，用 QGA 通道（`guest-exec`）跑命令、传文件，端到端验证全部在这台 guest 里完成
- **云主机（Ubuntu 22.04）**：代码只读复核、干净克隆核对与静态门禁；也在这里撞出了"包内二进制要求 glibc ≥ 2.38"这条基线
- **豆包（Doubao）**：代码编写、排障与文档整理

## 已知问题

- **`acdev build` 在 Windows 上产出的 `backend/` 里，随包二进制的权限位是 `0666`（没有可执行位）**，因为 Windows 文件系统不保留 Unix 执行位。在 Linux 上构建（含仓库自带的 CI）会保留 755。应用启动时会自动把缺位补成 755（覆盖 PG、Valkey、ffmpeg 以及 `node_modules/exiftool-vendored.pl/bin` 整个目录）；如果安装目录归 root 所有、当前用户改不了权限，会打印一条明确的 `chmod` 提示继续启动，而不是直接崩掉——但**部署时请确保二进制带可执行位**（或安装后用安装用户执行一次 `chmod -R a+rX` 并把 `backend/vendor`、`backend/upstream/server/node_modules/exiftool-vendored.pl/bin` 下的可执行文件置为 755）。这个坑不是假设：用 0666 的 exiftool 真跑过一次，缩略图任务 `EACCES` 无限重试、页面看着像卡死。
- 慢机器（QEMU TCG、负载 3 以上）首启可能到 6–15 分钟，其中大部分时间在 PG 迁移与 geodata 导入；缩略图生成在同等负载下单张可能到 2–3 分钟，冒烟脚本的轮询预算按此设的，不是卡死。

诚实列出，避免验收时踩坑：

1. **机器学习关闭**：人脸识别、智能搜索、OCR 都不可用（项目清单明确"机器学习关掉，智能搜索不验收"）。设置页里这些开关仍在，但不会生效。
2. **没有邮件**：未配置 SMTP，邀请邮件、找回密码邮件都发不出去。相册共享请用"添加用户"，不要用"通过邮箱邀请"。
3. **外部共享链接不可用**：Immich 的 shared link 需要外部可访问的域名，平台内页面固定 `http://acde.local`，链接只在应用内有效。
4. **没有备份/restic**：Immich 自带的 FUTO 备份功能随包未提供 restic，启动日志会有一行 `restic was not found on PATH` 的警告，属预期。
5. **只有 amd64，且要求 `glibc ≥ 2.38`**：随包二进制是 `linux-x64`（PG、Valkey、Node、ffmpeg、sharp 都是），Valkey 9 那批还引用了 `GLIBC_2.38` 符号。Dopame 满足；arm64 与更老的发行版都跑不了。
6. **首次启动耗时随 CPU 浮动**：QEMU TCG 软件模拟下实测 3–7 分钟（忙的时候到 15 分钟），二次启动 2–5 分钟；原生虚拟化会更快但没有实测数字，不写猜测值。状态页实时显示各服务进度，不是卡死。后端内部给 Immich 的就绪预算为 **30 分钟**（超过才判定启动失败）。
7. **Node 以压缩包随行**：`vendor/node/bin/node.gz`，首启解到 `<数据目录>/runtime/node`。这样做是因为单文件 118MB 超过托管平台 100MB 的单文件上限。解压后不再重复。
8. **`heapMb: 1024`**：给 NestJS + PG 留够堆，沙箱上限 4GiB 内。机器内存很小时首次迁移可能偏慢，但不会失败。
9. **地图瓦片不联网**：反向地理编码（城市/国家名）用随包 geodata 在本地算，地图底图仍需外网，离线时地图区域是空白。
10. **必须以非 root 身份运行**：PostgreSQL 拒绝 root 启动。Dopame 上后端本来就是普通用户，正常安装碰不到；手工在 guest 里调试时要用 `setpriv --reuid 65534 --regid 65534 --clear-groups` 降权，并把 `HOME` 显式指到数据目录（Dopame 的 `/etc/passwd` 是只读软链，`useradd`/`su` 都不可用）。
11. **启动日志里有几条无害噪声**：`Unable to open .../build-data/www/index.html, skipping SSR`（没有 SSR 入口文件）、`restic was not found on PATH`（未随包备份工具）、microservices 的相册邀请邮件任务报 `TypeError: flattenColorPalette is not a function`（`react-email` 与 `tailwindcss-mso` 的依赖解析问题）。没有 SMTP 时该任务本就不会发信，不影响任何核心功能。

## 许可

上游 Immich 为 AGPL-3.0，本仓库的适配层代码以同一许可证发布，`LICENSE` 为上游原文。
# Star Hunter 迁星计划 · 任务确认书（Immich / app-immich-wqbcs）

> 用途：上下文压缩或换窗口后，用这一份文件恢复全部已核实信息，不必重新爬官网。
> 最后核对：2026-12-09 18:2x（北京时间）／2026-12-09 04:2x（美中时间 UTC-6）

---

## 0. 一句话结论

把 **Immich**（照片视频管理，A 档 30 分）迁移成能在**全新干净 Dopame OS** 上装完即用、4 条核心功能全通的 Dopame 应用，推到 `0x00-Migration/app-immich-wqbcs` 的 `main` 分支即为提交。截止 **北京时间 2026-12-10 23:59:59**。

---

## 1. 比赛是什么

- 名称：Star Hunter: The Thousand-Star Migration Challenge（迁星计划），0x00 主办、BoHack 联办。
- 形式：全程线上，**个人参赛，无队伍**，13 岁以上可参加。
- 目标：把一个 GitHub ≥1000 星的开源项目搬到 Dopame OS（"把星星带回家"）。
- 可迁移类型：Web 应用（后端任意语言）／命令行工具（你写界面）／桌面应用（重写界面层）。

### 1.1 三条硬标准（缺一不算迁移成功）

1. **完整打包**：前端、后端、所需程序全部进包，只套远程网页壳不算。
2. **独立运行**：刚装好的干净 Dopame OS 上，只装你交的应用就能跑；开发机能用不算。
3. **功能完整**：该项目核心功能清单上每一项都能用。

---

## 2. 时间线（官方，北京时间 UTC+8）

| 阶段 | 时间 | 状态 |
|---|---|---|
| 报名 | 11/30 00:00 – 12/10 23:59:59 | 进行中（须本人确认已提交） |
| 项目清单公布 / 开放认领 | 12/2 20:00 | 已完成 |
| 正赛 | 12/4 – **12/10 23:59:59** | **进行中，截止即锁** |
| 验收 | 12/11 – 12/15 | 干净 Dopame OS 上跑清单 |
| 结果公布 / 申诉 | 12/15 公布，12/16 全天申诉 | |
| 决赛直播与颁奖 | 12/17 晚 | 前 13 名，无需自备 demo |
| 奖金发放 | 12/17 – 12/28（12/21 前填收款表） | |

时间换算：截止 = 北京时间 12/10 23:59:59 = UTC 12/10 15:59:59 = **美中时间 12/10 09:59:59**。
**核对时刻剩余：约 29 小时 30 分。**

---

## 3. 我这条任务：Immich 卡片原文要点

- Claim id：`immich`｜档位 **A（30 分）**｜★ 120,580｜许可证 **AGPL-3.0**
- 上游仓库：https://github.com/immich-app/immich
- 定位：照片与视频管理
- 后端职责：上传、缩略图与转码、时间线、相册、共享、地图（NestJS；机器学习服务可以关）

### 3.1 核心功能清单（验收逐条打勾，部分可用=不通过）

- [ ] 1. 首次启动创建 admin
- [ ] 2. 上传照片和一个视频；缩略图出现，视频能播放
- [ ] 3. 浏览时间线并看到 EXIF
- [ ] 4. 创建相册并分享给另一个用户

### 3.2 依赖与原生模块

- 随包：**PostgreSQL（带 VectorChord 扩展）**、**Valkey**、**ffmpeg**
- 原生模块：**sharp** 及 Immich 自带 N-API 扩展（N-API 在 Bun 下可用，只发 Linux 预编译二进制）
- 机器学习：**关掉**；智能搜索不在清单内，不验收

### 3.3 卡片给的迁移笔记

- server 与 microservices 从**同一个 bundle** 启动
- PostgreSQL 带 VectorChord、Valkey、ffmpeg 随包
- 机器学习关闭

### 3.4 该卡片的档位计分（7 分 → A 档）

shape 1 + data 0 + programs 2 + processes 2 + page 0 + interface 0 + rework 0 + size 2 = 7

> 说明：page 为 0 表示页面侧没有需要替换的平台缺失能力（相比 Excalidraw 的 crypto.subtle、OnlyOffice 的 iframe 编辑器）；rework 为 0 表示没有"必须重写才动"的功能。真正的工作量在 **programs=2（PG+Valkey+ffmpeg 三个外部程序）** 和 **processes=2（多进程 + 多窗口实时）**。

---

## 4. 平台硬约束（"Before you start" 12 条，已归并成可执行项）

1. 后端入口必须是 Node/Bun 程序，由 Bun 在 Dopame OS 上跑；其它语言后端打成 Linux x86_64 程序，由薄 JS 后端以子进程启动。
2. 后端**不对外开 TCP 端口**：`listen(port)` 被运行时改写成应用私有 AF_UNIX 套接字（`$ACDE_APP_SOCKETS/<port>.sock`），代码不用改；页面同源 `fetch('/api/...')`，不写主机名和端口。
3. 进程间通信走 AF_UNIX 或 AF_INET 回环，优先 AF_UNIX。只讲 TCP 的服务（如 Meilisearch）绑 `127.0.0.1` 的启动时随机空闲端口，两端都拿这个端口，**不许固定端口、不许 0.0.0.0**。
4. 数据库/缓存/搜索/ffmpeg 等随包，由后端当子进程启动；首次启动在**应用数据目录**初始化（PG 要 initdb）；数据一律不进安装目录。用进程内替代（PGlite 替 PG、进程内队列替 Redis）同样计分。
5. 许可证不允许分发的服务现场安装（MongoDB、ES 7.11+、CockroachDB、Redpanda…），由用户装、连可配置地址，连不上要**在页面上说明装什么**而不是崩。→ Immich 用的 PG/Valkey 可随包，**不需要**走这条。
6. `backend.files` 列出运行时从磁盘读的东西（迁移、模板、插件、前端构建、随包程序）；构建会拷到 `backend/` 下同相对路径，保留软链与可执行位。启动子进程用 `spawn(process.execPath, [process.argv[1], '<mode>'])`。
7. 原生模块：Bun 加载不了 V8-API 扩展（better-sqlite3、sqlite3、bcrypt）；`acdev` 会直接拦下并提示替代（bun:sqlite / node:sqlite / bcryptjs）。N-API 扩展（sharp、argon2）可用。
8. 页面运行时限：**无 Service Worker、无 WebRTC、无 MediaSource；crypto.subtle 只有 digest；iframe 内编辑区不工作；`confirm()` 恒 false、`prompt()` 恒 null**（改页面内弹窗）。
9. 窗口**无地址栏**，外链在浏览器打开；分享链接/短链必须给"应用内打开"的入口。所有窗口共用一个登录态。
10. 页面 origin 固定 `http://acde.local`（site URL、trusted origins、allowed hosts 都要设它）。
11. 非 JS 后端（Go/Rust/Python/Java）打包成 Linux x86_64 程序随包，薄 JS 后端启动，经 AF_UNIX（优先）或 127.0.0.1 空闲端口通信，页面统一走 JS 后端。CLI 工具同理，界面自己写。桌面应用把主进程逻辑搬进后端、渲染层变成页面。
12. 总管（AI）靠**语义树**不靠像素：按钮/链接/输入框/下拉/列表项/弹窗都要有可读名字（文本、aria-label 或关联 label），图标按钮也要；用原生元素或正确 role，别用 div 装按钮；加载/错误/完成状态要用文字表达。

其它已知环境事实：应用内存上限 = 清单 `heapMb` ×4，最小 512MiB、最大 4GiB，不写默认 1GiB（沙箱 4GiB）→ 重后端要写 `"heapMb": 1024`。

---

## 5. 计分规则

### 5.1 项目分

- 项目分 = **所有评为 Fine 的项目**之和；每个 = 档位分（A30/B20/C10）+ 加分。
- 只评到 Pass 或未过验收的**不计分**。
- 档位入清单即定，不因后续平台能力变化改判。

### 5.2 加分（在通过验收基础上另计）

| 加分项 | 分值 | 要求 |
|---|---|---|
| 总管能操作 | +10 | 给总管核心功能清单，它靠读页面语义、点控件走完全部条目，不用像素坐标 |
| 总管能调用 | +15 | 应用声明 ≥3 个覆盖核心功能的函数（名称+说明+参数），总管直接调用完成 |
| 新功能 | +5/个，上限 +20 | 原项目没有的功能，README 写清用途与验证方法；换皮换词不算 |

### 5.3 质量等级 Fine 的四条（全 yes 才 Fine）

1. **一次装好**：只照 README 装，不补依赖、不改配置、不手敲命令，应用能打开。
2. **数据不丢**：清单过程中造数据＋改设置，完全退出再打开，逐项比对不缺失。
3. **跑得稳**：清单走两遍（第二遍基于第一遍数据），无崩溃、白屏、约 10 秒无响应、错误弹窗、后端未捕获异常。
4. **README 说实话**：拆成"怎么装/怎么用/与原项目差异/已知问题"逐条核；说能用却不能用、漏写问题、缺安装或使用步骤 = no。

### 5.4 奖金

- 名次奖：1 名 6000；2 名 2×4000；3 名 3×2000；优秀 7×1000（第 1–6 名拿前三等，7–13 名拿优秀）。同分按"最后一次 push 到 main 更早"排前。
- 迁移完成奖（仅 Fine）：A 档 200 元，B/C 100 元；同项目多人 Fine 取分数最高者，同分取先完成者；每人最多 2 个。
- 周边：每个 Fine 项目的参赛者得一套社区周边（本次新增：找 bug 前 30 名也发一套）。
- 迁移奖、攻略奖、周边**可与名次奖叠加**。

---

## 6. 提交规范

### 6.1 仓库结构（官方推荐，便于评审）

```
upstream/         原项目，git submodule，pin 到 release tag 或 commit
patches/          你对它的改动，一改一补丁（或用子模块分支上的 commit）
acde.config.jsonc 应用配置：entry、backend、backend.files、actions
src/              适配层：启动随包服务、路径、页面内弹窗、打开链接入口
README.md         按模板写
LICENSE           原项目许可证
```

不要就地重写上游源码，构建时打补丁——评审看得清、跟进新版本也简单。

### 6.2 README 模板（七段，缺一在"Fine"判定里直接 no）

```
# <Project> for Dopame OS
## Upstream        URL、版本（tag 或 commit）、许可证
## Changes         改了什么、为什么，一行一条（对应 patches/ 哪个补丁）
## Services        随包：名称、版本、通信方式（AF_UNIX socket 名 / 127.0.0.1 端口如何选）
                   现场安装：名称、版本、需要的设置、地址怎么改
## Checking the core features   逐条：步骤 → 应该看到什么
## New features   原项目没有的功能：用途 → 验证步骤
## Manager AI      可操作：语义加在哪；可调用：声明了哪些函数
## AI tools        用了哪些
```

### 6.3 规则红线

- 只能你（和评审）推你的仓库；`main` 不可强推、不可删。
- 仓库公开：**不提交密码、token、私钥**。
- 保留原项目 LICENSE 与署名，改动以同一许可证发布。
- 截止时只认 `main` 那一个版本（按 GitHub 记录的推送时间），之后只读，重建只依据它。
- 验收不过**不能重交**；`acdev check/build` 通过 ≠ 验收通过。

---

## 7. 已核实事实（本机 + 远端，2026-12-09 核对）

| 项 | 结果 |
|---|---|
| 主项目目录 | `D:\xinjian\contributions\app-immich-wqbcs` |
| 远端仓库 | `https://github.com/0x00-Migration/app-immich-wqbcs.git`，public，默认 `main` |
| 仓库创建时间 | 北京时间 2026-12-09 15:43（认领是当天新做的） |
| 推送状态 | `pushed_at` = 创建时间，**仅 1 个 initial commit**，尚无真实提交 |
| 48 小时计时 | 到 12/11 15:43 释放，**晚于截止**，截止前不会被自动释放；但仍须 push 才算提交 |
| 本地仓库内容 | `.acde-sdk/`、`.github/`、`src/`、`acde.config.jsonc`（id 仍是模板 `my-app`）、`acde.config.schema.json`、`index.html`、`package.json`、`bun.lock`；**无 upstream/、patches/、README** |
| 本机推送凭据 | **无**。`gh` 未登录；`git push --dry-run` 卡在凭据弹窗（已中止） |
| acdev | `1.2.3-ces.11`（1.2.3 稳定线，符合官方"统一用 1.2.3"要求），Bun 1.4.5 |
| acdev doctor | 无 error，2 warn：①`@acde/api` 1.2.3 vs 1.2.3-ces.11（跑 `acdev sdk update`）②agent skill 未装（`acdev skills install`） |
| 干净系统镜像 | **已拉取完成**：`C:\Users\gwc\AppData\Local\acdev\vm\images\dopameos-20261209-1-x86_64.qcow2`，加速器 WHPX |
| 上游 Immich tags | 最新 **v3.4.2**（另有 v3.4.1 / v3.4.0 / v3.3.6 / v3.3.5…） |
| 其它要求 | 评测机 12/4 的 Dopame OS 版本，正赛期间不变；评测机在线；验收账号 tester / dopame-dev（镜像内置） |

---

## 8. 责任划分（已确认）

### 8.1 我（Doubao）负责

- 仓库结构：`upstream/` 子模块 pin 版本、`patches/`、`src/` 适配层、`acde.config.jsonc`（含 `actions`、`heapMb`、`capabilities`）、`README.md`、`LICENSE`
- 打包层：PostgreSQL+VectorChord、Valkey、ffmpeg 随包；server 与 microservices 同 bundle；数据落应用数据目录；AF_UNIX 通信；ML 关闭；sharp/自研 N-API 的 Linux 预编译
- 页面适配：`acde.local` origin、应用内打开链接入口、confirm/prompt 换页面内弹窗、控件语义化命名
- 加分项：总管可操作（语义）、总管可调用（≥3 个 actions）、新功能
- 自测：`acdev check` → `build` → `install` → `acdev vm` 干净系统走两遍清单（稳、数据留存）
- git 版本控制、CI 绿灯、README 与实际一致

### 8.2 只有用户能做（阻塞项）

1. **GitHub 授权**：自己跑 `gh auth login`，或提供带 `repo` 权限的 PAT（用环境变量注入，不入库）——没有它代码推不上去 = 没有提交
2. **接受仓库邀请**（`<repo URL>/invitations`，邮件也有，7 天有效）——否则无写权限
3. **确认报名已提交**（报名页对未登录访客显示 "Registration is closed"，需用注册账号自查）

### 8.3 主办方负责

12/11–12/15 干净 Dopame OS 正式验收、加分复判（先 AI 后人工）、12/16 申诉窗口、12/17 决赛与颁奖。

---

## 9. 待决事项

| # | 事项 | 建议 | 状态 |
|---|---|---|---|
| 1 | 上游钉 v3.4.2 还是 v3.3.6 | 先 v3.4.2（卡面要求 VectorChord，与 3.x 依赖形态一致）；踩坑则退 v3.3.6 并在 README 记录 | 待用户拍板 |
| 2 | GitHub 授权方式 | 用户自跑 `gh auth login`（推荐）或给 PAT | 待用户 |
| 3 | 报名状态 | 用户登录 0x00 自查 | 待用户 |

---

## 10. 下一步执行顺序（授权到位即可开跑）

1. `acdev sdk update`；`acdev skills install`
2. `git submodule add https://github.com/immich-app/immich.git upstream`，`git -C upstream checkout v3.4.2`
3. 摸清 Immich 启动面：`server/`（NestJS）+ `machine-learning`（关）+ `immich-admin`/web 静态资源；确认 listen 的端口与 PG/Valkey 连接配置
4. 下载并内置：PostgreSQL（含 VectorChord 扩展）、Valkey、ffmpeg（Linux x86_64 预编译），首启在数据目录 initdb
5. 写薄 JS 后端（`server.ts`）以子进程起 PG/Valkey/ffmpeg/immich server，`backend.files` 带齐迁移与前端构建
6. 过 4 条核心功能 → 写 `actions`（如 create_album、share_album、upload_asset、get_timeline）→ 语义化命名
7. `acdev vm start`，在干净镜像里 `provision` + `smoke` + 走两遍清单
8. 写 README 七段 → `acdev check` / `build` → push main → 看 Actions 绿
9. 12/10 22:00 前留出 2 小时缓冲，做最后一次干净系统复验

---

## 11. 源码出处

- 活动主页：https://0x00.community/events/star-hunter/
- 项目清单（含"Before you start / 档位规则 / 加分项"）：https://0x00.community/events/star-hunter/projects/
- 参赛者指南（验收流程、README 模板、actions 声明、提交）：https://0x00.community/events/star-hunter/guide/
- 飞书 FAQ（Q1–Q22，含 1.2.3 版本要求、actions 计分、内存上限）：https://xcnv4iceks69.feishu.cn/wiki/AAzswuConiBvCRkBSimc2ZXynpf
- Dopame OS 文档：https://docs.dopame.ai/en/
- Immich 上游：https://github.com/immich-app/immich

---

## 12. 变更记录

- 2026-12-09 18:2x：首版建立，完成官网三页 + 飞书 FAQ + 本地仓库 + 远端 API 的交叉核对。
/**
 * 全项目唯一的路径来源。任何模块都不得自行拼接 process.cwd()。
 *
 * Dopame 上后端的工作目录就是应用数据目录，持久数据一律落在 cwd 下；
 * 随包二进制与上游构建产物位于 bundle 内（import.meta.dir 的上一级）。
 */
import { join } from 'node:path';

/** bundle 根：构建后为 backend/，源码态为项目根 */
const bundleRoot = join(import.meta.dir, '..');

/** 运行期数据根：Dopame 上即应用数据目录 */
const dataRoot = process.cwd();

export const paths = {
  /** 数据根 */
  data: dataRoot,
  /** 日志目录（每个服务一个文件） */
  logs: join(dataRoot, 'logs'),
  /** 供随包服务使用的 socket 目录：优先用平台给的私有目录 */
  sockets: process.env.ACDE_APP_SOCKETS ?? join(dataRoot, 'sockets'),
  /** PostgreSQL 数据目录 */
  pgData: join(dataRoot, 'pg'),
  /** PostgreSQL 运行时临时目录（socket、pid） */
  pgRun: join(dataRoot, 'pg-run'),
  /** Immich 媒体库 */
  media: join(dataRoot, 'media'),
  /** Immich 上传落地目录 */
  upload: join(dataRoot, 'upload'),
  /** 运行期解出来的可执行文件（Node）放这里，安装目录保持只读 */
  runtime: join(dataRoot, 'runtime'),
  /** 随包二进制与上游产物 */
  vendor: join(bundleRoot, 'vendor'),
  upstream: join(bundleRoot, 'upstream'),
  /** Immich 运行期资源：geodata、插件、build-lock.json */
  buildData: join(bundleRoot, 'vendor/build-data'),
  /** 随包 ffmpeg / ffprobe（静态编译，不依赖系统库） */
  ffmpegBin: join(bundleRoot, 'vendor/ffmpeg'),
  /**
   * 随包的系统级动态库：PostgreSQL / Valkey 的官方构建链接了 libicu、libssl、
   * libsystemd 等发行版库，而 Dopame 这类 NixOS 派生系统不把它们放在加载器默认
   * 路径上。只通过二进制自带的 `$ORIGIN` 相对 RPATH 生效（见 tools/patch-rpath.sh），
   * 绝不进 `LD_LIBRARY_PATH`——那会污染一切子进程。
   */
  syslibs: join(bundleRoot, 'vendor/syslibs'),
} as const;

export type Paths = typeof paths;

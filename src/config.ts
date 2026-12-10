/**
 * 由路径与运行期事实生成各服务配置。纯函数，唯一一处决定"服务怎么连"。
 *
 * 连接策略（对齐平台规则）：
 * - PostgreSQL：AF_UNIX socket，`listen_addresses` 为空，不开 TCP
 * - Valkey：只讲 TCP，因此绑 127.0.0.1 上的启动时随机空闲端口
 * - Immich server：只监听 127.0.0.1 随机端口，由后端反代成同源 /api
 */
import { paths } from './paths.ts';

export interface DatabaseConfig {
  readonly port: number;
  readonly socketDir: string;
  readonly user: string;
  readonly password: string;
  readonly database: string;
  /** 传给 libpq 的连接串：走 socket，不落任何 TCP 地址 */
  readonly url: string;
}

export interface CacheConfig {
  readonly port: number;
  readonly host: string;
  readonly url: string;
}

export interface ImmichConfig {
  readonly port: number;
  readonly env: Record<string, string>;
}

const DB_USER = 'immich';
const DB_NAME = 'immich';
/** 本机单用户应用，密码只用于满足 libpq 的认证形式，暴露面限于 unix socket */
const DB_PASSWORD = 'immich';

export function databaseConfig(port: number): DatabaseConfig {
  return {
    port,
    socketDir: paths.sockets,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    url: `postgres://${DB_USER}:${DB_PASSWORD}@/${DB_NAME}?host=${encodeURIComponent(paths.sockets)}&port=${port}`,
  };
}

export function cacheConfig(port: number): CacheConfig {
  return {
    port,
    host: '127.0.0.1',
    url: `redis://127.0.0.1:${port}`,
  };
}

export function immichConfig(db: DatabaseConfig, cache: CacheConfig, port: number): ImmichConfig {
  return {
    port,
    env: {
      NODE_ENV: 'production',
      IMMICH_PORT: String(port),
      IMMICH_HOST: '127.0.0.1',
      // 数据一律落在应用数据目录，绝不进安装目录
      IMMICH_MEDIA_LOCATION: paths.media,
      IMMICH_UPLOAD_LOCATION: paths.upload,
      DB_URL: db.url,
      DB_VECTOR_EXTENSION: 'vectorchord',
      REDIS_URL: cache.url,
      REDIS_HOSTNAME: cache.host,
      REDIS_PORT: String(cache.port),
      // 清单只要求上传、缩略图、时间线 EXIF、相册共享；机器学习关闭
      IMMICH_MACHINE_LEARNING_ENABLED: 'false',
      IMMICH_MACHINE_LEARNING_URL: '',
      // 资源目录（geodata / 核心插件 / build-lock.json）随包提供，不写死 /build
      IMMICH_BUILD_DATA: paths.buildData,
      // 静态编译的 ffmpeg/ffprobe，Immich 内部按 PATH 与 fluent-ffmpeg 找
      PATH: `${paths.ffmpegBin}:${process.env.PATH ?? '/usr/local/bin:/usr/bin:/bin'}`,
      FFMPEG_PATH: `${paths.ffmpegBin}/ffmpeg`,
      FFPROBE_PATH: `${paths.ffmpegBin}/ffprobe`,
      // Node 与原生模块（sharp/argon2）同样需要随包的系统级库
      LD_LIBRARY_PATH: paths.syslibs,
      // 前端由后端反代，不需要 Immich 自带的 CORS 放宽
      IMMICH_TRUSTED_PROXIES: '127.0.0.1',
    },
  };
}

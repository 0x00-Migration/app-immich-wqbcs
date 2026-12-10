/**
 * 动作名清单：页面动作与 acde.config.jsonc 之间的唯一真源。
 *
 * 为什么单独放一个文件：动作处理器跑在页面里（`src/page/actions.js`），而后端的构建产物
 * 才是平台静态扫描的对象。平台要求"声明的动作在构建产物里能被找到名字"，所以后端在启动时
 * 用这份清单核对注入的脚本，名字也随之进入后端 bundle。
 */
export const ACTION_NAMES = [
  'library_summary',
  'find_assets',
  'create_album',
  'share_album',
  'upload_from_url',
] as const;

export type ActionName = (typeof ACTION_NAMES)[number];

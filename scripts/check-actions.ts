/**
 * 声明一致性检查：acde.config.jsonc 里的 actions 与页面里真正注册的处理器必须一一对应。
 *
 * 为什么要有这个门禁：FAQ 明确写"README 描述但未声明不予计分"，
 * 反过来声明了却没有实现，总管调用会直接失败。两个方向都要卡住。
 */
const root = `${import.meta.dir}/../`;
const configText = await Bun.file(`${root}acde.config.jsonc`).text();
const pageText = await Bun.file(`${root}src/page/actions.js`).text();

/** 去掉 // 行注释（配置里有中文注释，JSON.parse 不认） */
const stripped = configText.replace(/^\s*\/\/.*$/gm, '');
const config = JSON.parse(stripped) as {
  actions?: Array<{ name: string; description: string; inputSchema: unknown }>;
};

const declared = (config.actions ?? []).map((action) => action.name);

/** 页面里 definitions 对象的键名就是注册的处理器名 */
const block = pageText.split('const definitions = {')[1]?.split('\n};')[0] ?? '';
const implemented = [...block.matchAll(/^ {2}([a-z][a-z0-9_]*): \{/gm)]
  .map((m) => m[1])
  .filter((name): name is string => typeof name === 'string');

const problems: string[] = [];
for (const name of declared) {
  if (!implemented.includes(name)) problems.push(`声明了 ${name}，但页面里没有对应处理器`);
  const action = config.actions?.find((a) => a.name === name);
  if (!action?.description) problems.push(`${name} 缺少 description`);
  if (!action?.inputSchema) problems.push(`${name} 缺少 inputSchema`);
}
for (const name of implemented) {
  if (!declared.includes(name)) problems.push(`实现了 ${name}，但 acde.config.jsonc 没有声明`);
}

if (declared.length < 3) problems.push(`动作少于 3 个（当前 ${declared.length}）`);
if (new Set(declared).size !== declared.length) problems.push('动作名有重复');

if (problems.length > 0) {
  console.error('动作声明检查未通过：');
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log(`动作声明检查通过：${declared.length} 个动作，声明与实现一致（${declared.join(', ')}）`);

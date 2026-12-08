import {readFile, writeFile} from 'node:fs/promises';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const context = vm.createContext({});
for (const name of ['tasks.js', 'agent-brief.js']) {
  vm.runInContext(await readFile(new URL(name, root), 'utf8'), context, {filename:name});
}
for (const [file, task] of [['agent-brief.txt', 'choose'], ['agent-brief-lean.txt', '3']]) {
  const brief = vm.runInContext(`buildAgentBrief("${task}", "30", "local")`, context);
  await writeFile(new URL(file, root), brief);
}
console.log('Updated the no-JavaScript task-discovery and Lean review briefs from the shared builder');

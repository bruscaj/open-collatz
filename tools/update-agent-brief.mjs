import {readFile, writeFile} from 'node:fs/promises';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const context = vm.createContext({});
for (const name of ['tasks.js', 'agent-brief.js']) {
  vm.runInContext(await readFile(new URL(name, root), 'utf8'), context, {filename:name});
}
const brief = vm.runInContext('buildAgentBrief("5", "60", "local")', context);
await writeFile(new URL('agent-brief.txt', root), brief);
console.log('Updated the no-JavaScript example brief from the shared builder');

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { addTask, completeTask, removeTask } from './src/tasks.js';

const FILE = 'tasks.json';
const load = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : []);
const save = (tasks) => writeFileSync(FILE, JSON.stringify(tasks, null, 2));

const [command, ...args] = process.argv.slice(2);

if (command === 'add') {
  save(addTask(load(), args.join(' ')));
} else if (command === 'done') {
  save(completeTask(load(), Number(args[0])));
} else if (command === 'remove') {
  save(removeTask(load(), Number(args[0])));
} else if (command === 'list') {
  for (const t of load()) console.log(`${t.id}. [${t.done ? 'x' : ' '}] ${t.title}`);
} else {
  console.log('Usage: node cli.js <add|list|done|remove> [args]');
}

// Guards docs/tasks.json, the agent task list (see docs/agent-workflow.md).
// Agents may only change a task's `status`: tasks are never deleted, and
// their description and verification steps are never reworded. Compares the
// working copy with the last commit; with no git history it only checks the
// shape.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const FILE = 'docs/tasks.json';
const STATUSES = ['failing', 'passing'];
const errors = [];

function parse(text, where) {
  try {
    return JSON.parse(text).tasks ?? [];
  } catch (error) {
    errors.push(`${where}: not valid JSON (${error.message}).`);
    return [];
  }
}

const tasks = parse(readFileSync(`${root}/${FILE}`, 'utf8'), FILE);
const ids = new Set();
for (const [i, task] of tasks.entries()) {
  const where = `${FILE}: task ${task?.id ?? `#${i + 1}`}`;
  if (typeof task?.id !== 'string' || !/^[a-z0-9-]+$/.test(task.id)) {
    errors.push(`${where} needs an "id" in lowercase-kebab-case.`);
  } else if (ids.has(task.id)) {
    errors.push(`${where} is listed twice; give the new one another id.`);
  }
  ids.add(task?.id);
  if (typeof task?.description !== 'string' || !task.description.trim()) {
    errors.push(`${where} needs a "description".`);
  }
  if (!STATUSES.includes(task?.status)) {
    errors.push(`${where}: "status" must be "failing" or "passing".`);
  }
  if (
    !Array.isArray(task?.verification) ||
    task.verification.length === 0 ||
    !task.verification.every(step => typeof step === 'string')
  ) {
    errors.push(`${where} needs "verification": a list of steps (strings).`);
  }
}

let committed = null;
try {
  committed = execFileSync('git', ['show', `HEAD:${FILE}`], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
} catch {
  // No git, no commits, or the file is new: shape checks only.
}
if (committed !== null) {
  const current = new Map(tasks.map(task => [task?.id, task]));
  for (const before of parse(committed, `HEAD:${FILE}`)) {
    const now = current.get(before.id);
    const fix = `Restore it with \`git show HEAD:${FILE}\`; only "status" may change.`;
    if (!now) {
      errors.push(`${FILE}: task "${before.id}" was deleted. ${fix}`);
    } else if (now.description !== before.description) {
      errors.push(`${FILE}: task "${before.id}" description changed. ${fix}`);
    } else if (
      JSON.stringify(now.verification) !== JSON.stringify(before.verification)
    ) {
      errors.push(`${FILE}: task "${before.id}" verification changed. ${fix}`);
    }
  }
}

if (errors.length) {
  console.error(`Task list check failed (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
const passing = tasks.filter(task => task.status === 'passing').length;
console.log(`Task list check passed: ${passing}/${tasks.length} passing.`);

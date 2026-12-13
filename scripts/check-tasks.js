// Guards docs/tasks.json, the agent task list (see docs/agent-workflow.md).
// Agents may only change a task's `status`: tasks are never deleted, and
// their description and verification steps are never reworded.
//
//   node scripts/check-tasks.js              working copy vs HEAD
//   node scripts/check-tasks.js --staged     staged copy vs HEAD (pre-commit)
//   node scripts/check-tasks.js --base REF   working copy vs the merge base
//                                            with REF (CI: the PR's base)
//
// With no git history, or the file not yet committed, it only checks shape.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const FILE = 'docs/tasks.json';
const STATUSES = ['failing', 'passing'];
const errors = [];

const args = process.argv.slice(2);
const staged = args.includes('--staged');
const baseIndex = args.indexOf('--base');
const baseRef = baseIndex === -1 ? null : args[baseIndex + 1];
if (baseIndex !== -1 && !baseRef) {
  console.error(
    'check-tasks: --base needs a git ref, e.g. --base origin/main.'
  );
  process.exit(1);
}

const git = (...gitArgs) =>
  execFileSync('git', gitArgs, {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });

function parse(text, where) {
  try {
    return JSON.parse(text).tasks ?? [];
  } catch (error) {
    errors.push(`${where}: not valid JSON (${error.message}).`);
    return [];
  }
}

let currentText;
if (staged) {
  try {
    currentText = git('show', `:${FILE}`);
  } catch {
    currentText = readFileSync(`${root}/${FILE}`, 'utf8');
  }
} else {
  currentText = readFileSync(`${root}/${FILE}`, 'utf8');
}
const tasks = parse(currentText, staged ? `${FILE} (staged)` : FILE);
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

// The commit to compare against.
let compareRef = 'HEAD';
if (baseRef) {
  try {
    compareRef = git('merge-base', baseRef, 'HEAD').trim();
  } catch (error) {
    // Fail rather than skip: a silent skip is how the guard stopped working.
    console.error(
      `check-tasks: cannot find the merge base of "${baseRef}" and HEAD ` +
        `(${String(error.stderr ?? error.message).trim()}). Fetch full ` +
        'history (actions/checkout with fetch-depth: 0) or pass a ref that exists.'
    );
    process.exit(1);
  }
}

let committed = null;
try {
  committed = git('show', `${compareRef}:${FILE}`);
} catch {
  // No git, no commits, or the file is new: shape checks only.
}
if (committed !== null) {
  const current = new Map(tasks.map(task => [task?.id, task]));
  const label = baseRef ? `${baseRef} (merge base)` : 'HEAD';
  for (const before of parse(committed, `${label}:${FILE}`)) {
    const now = current.get(before.id);
    const fix = `Restore it from \`git show ${compareRef}:${FILE}\`; only "status" may change.`;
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

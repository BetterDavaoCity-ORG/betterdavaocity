# Agent workflow

How an AI agent works through a session here, so the next session (which
remembers nothing) can pick up where this one stopped.

## State files

- [`progress.md`](progress.md): a running log, newest first. What was done,
  what was verified, what is blocked, and what to do next.
- [`tasks.json`](tasks.json): the task list. Each task has an `id`, a
  `description`, a `status` (`failing` or `passing`) and `verification`
  steps.
  - **Agents only change `status`.** Never delete a task or reword its
    description or verification; `npm run check:tasks` fails if you do.
    The pre-commit hook checks the staged copy, and CI compares the pull
    request with its base branch, so `--no-verify` doesn't get past it.
  - Add new tasks at the end, with `status: "failing"`.
  - A task is `passing` only once you have done every verification step
    yourself in this session.

## Session protocol

1. **Orient.** Read `AGENTS.md`, the top entry of `progress.md` and the
   `failing` tasks in `tasks.json`. Run `git status` and look at the last
   ten commits.
2. **Baseline.** Run `npm run check`. If it fails before you have changed
   anything, fixing that is the task.
3. **Smoke test** (below) when the session touches pages or content.
4. **Pick ONE task**: a `failing` task, or what the maintainer asked for.
   Don't start a second until the first is passing or written up as
   blocked.
5. **Implement** the smallest change that does it, on a branch off `main`.
6. **Verify end to end:** `npm run check`, the task's `verification` steps,
   and the changed pages in a browser. Then run
   [review-checklist.md](review-checklist.md) against your own diff.
7. **Record.** Set the task's `status`, and add a `progress.md` entry: date,
   task id, what changed, how you verified it, and what's next or blocked.
8. **Commit** only after the maintainer says yes, with a Conventional
   Commit message that says why.

## Smoke routes

Start `npm run dev`, then load each route at 390 px wide (Playwright MCP or
Claude in Chrome). Each page must render its heading, and the console must
show no errors or warnings (the app logs data problems as dev warnings).

| Route                                                                         | Look for                            |
| ----------------------------------------------------------------------------- | ----------------------------------- |
| `/`                                                                           | Hero, task hub, header search works |
| `/services`                                                                   | Category list; search filters       |
| `/services/business/apply-for-barangay-clearance-and-mayors-business-permits` | Guide with summary card             |
| `/government/departments`                                                     | Office directory with phone links   |
| `/government/departments/city-health-office`                                  | Office page, summary, linked guide  |
| `/government/officials`                                                       | Officials and barangay finder       |
| `/hotlines`                                                                   | Hotline list with `tel:` links      |

With the Playwright MCP, run them all at once: call
`browser_run_code_unsafe` with `filename` set to
`scripts/smoke-routes.mcp.js`. It returns `ok`, a list of `problems` and
each route's heading.

Load each route as a full navigation. Switching routes with
`history.pushState` races the lazy-loaded pages and reads the previous
page's heading. Some pages put their `h1` outside `<main>`.

For a pull request, repeat the routes you touched on the Vercel preview URL.

## When something goes wrong

- A check fails: read the message; it says how to fix the problem.
- You made a mistake that a check could have caught: add the check (see
  "When you make a mistake, add a rule" in `AGENTS.md`), and note it in
  `progress.md`.
- You are unsure whether a change alters product behaviour: stop and ask.

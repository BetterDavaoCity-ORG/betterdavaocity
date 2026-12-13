# Agent workflow

How an AI agent works through a session here.

## Where state lives

There are no state files in the repo. Each session starts from git and
GitHub:

- **The task:** what the maintainer asked for, or a GitHub issue.
- **What was done and why:** commit messages and `git log`.
- **How it was verified, and what's next or blocked:** the pull request
  description, or a comment on the issue.

## Session protocol

1. **Orient.** Read `AGENTS.md` and the issue or request. Run
   `git status` and look at the last ten commits.
2. **Baseline.** Run `npm run check`. If it fails before you have changed
   anything, fixing that is the task.
3. **Smoke test** (below) when the session touches pages or content.
4. **Do ONE task**: what the maintainer asked for. Don't start a second
   until the first is done or written up as blocked.
5. **Implement** the smallest change that does it, on a branch off `main`.
6. **Verify end to end:** `npm run check`, any checks the task or issue
   names, and the changed pages in a browser. Then run
   [review-checklist.md](review-checklist.md) against your own diff.
7. **Record.** Write what changed, how you verified it, and what's next or
   blocked in the pull request description (or, before there is one, in
   your report to the maintainer).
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
  "When you make a mistake, add a rule" in `AGENTS.md`), and say so in
  the pull request description.
- You are unsure whether a change alters product behaviour: stop and ask.

# Progress log

Newest first. One entry per session or task: date, task id, what changed,
how it was verified, and what's next or blocked. See
[agent-workflow.md](agent-workflow.md).

<!--
## YYYY-MM-DD: <task id>

- Changed: ...
- Verified: npm run check; smoke routes ...; task verification steps ...
- Next / blocked: ...
-->

## 2026-12-12: harness-cleanup, harness-unit-tests

- Changed: removed dead code and starter-kit docs (item 9); added Vitest
  with 18 unit tests, run by `npm run check` (item 10); added
  `scripts/smoke-routes.mcp.js`.
- Verified: `npm run check` passes; smoke script `ok` on all 7 routes;
  deliberate breaks fail the tests (except the hub filter; see
  harness-audit.md, "Still open").
- Next: push the branch and open a pull request so CI runs
  (`harness-ci-green`).

## 2026-12-12: agent harness (branch `chore/agent-harness`)

- Changed: format baseline, `npm run check`, CI, content wiring checks,
  shared reviewer agent and guardrails, `AGENTS.md`, this workflow. See
  [harness-audit.md](harness-audit.md).
- Verified: `npm run check` passes; each new content check was broken on
  purpose and fired.
- Next: `harness-cleanup` and `harness-unit-tests` in `tasks.json`.

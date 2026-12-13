# Agent harness audit

An audit of what lets AI coding agents work in this repository reliably, with
little supervision: instructions, checks, feedback loops, review and safety.
Done 2026-12-12; Phase 2 results are appended at the end.

Baseline on 2026-12-12: `eslint .` passes (6 s), `tsc` passes (5 s),
`check:content` passes, `prettier --check .` fails on 27 files.

Legend: ✅ good, ⚠️ weak, ❌ missing.

## Findings

### 1. Entry point instructions ⚠️

`CLAUDE.md` exists (110 lines) and is mostly accurate and dense, but it is a
manual rather than a map: it inlines the whole content-system spec. There is
no `AGENTS.md` for non-Claude agents, and no golden rules or safety section.
Stale parts: it names `Card` and `ListItem` primitives that don't exist in
`src/components/ui/`, lists `npm run setup` as setup for new installations
(see 9), and `dev:yaml` (writes a `services.json` nothing reads).

### 2. Repo as system of record ⚠️

Good: `PRODUCT.md`, `DESIGN.md`, `CONTRIBUTING.md`, `CONTENT-GUIDE.md`,
`docs/data-sources.md`, and dated decisions inside `CLAUDE.md`.

Missing or outside the repo: the departments spec (a claude.ai doc); the
review reports and reviewer prompt (`code-reviews/` and `.claude/` are
gitignored); a decisions log.

Stale docs an agent would trust: `src/data/README.md` (old `subcategories`
schema), `src/lib/README.md` (a theme selector nothing mounts),
`STARTER-KIT-README.md` and `STARTER-KIT-SUMMARY.md` (Lapu-Lapu starter kit),
`DEPLOYMENT-GUIDE.md` (deployment is Vercel PRs), `CHANGELOG.md` (last entry
0.2.0, 2026-03-07). An agent must guess which docs are current.

### 3. Bootstrapping ⚠️

`npm install` (installs the husky hook), `cp env.example .env.local` and
`npm run dev` work; a fresh setup takes about 1–2 minutes. There is no single
`check` command, so an agent must know to run lint, `format:check` and build
separately. No `engines` field (a TODO in `CONTRIBUTING.md`), no `typecheck`
script.

### 4. Mechanical enforcement ⚠️

Enforced: TypeScript strict and `noUnused*` (`tsconfig.app.json`), ESLint
recommended + react-hooks (`eslint.config.js`), Prettier via lint-staged
(`package.json`, `.husky/pre-commit`), and two content checks with fix-it
messages (`scripts/check-content.js`).

Prose or dev-console warnings only:

- register each new category in `categoryIndexMap` (`src/data/yamlLoader.ts`);
- one thread colour per service category (`src/lib/threads.ts`);
- a department's `group` must be in `OFFICE_GROUPS` (dev-only warning,
  `yamlLoader.ts`);
- an office JSON's `services` must point to real guides (dev-only warning,
  `OfficePage.tsx`);
- `tasks.yaml` entries for missing guides are dropped silently;
- `{PLACEHOLDER}` tokens with no value ship unchanged.

The format baseline is broken: lint-staged skips `*.yaml` and `*.html`, and
`.prettierignore` doesn't skip `.impeccable/`, so 27 files fail
`format:check`.

### 5. Feedback loops / sensors ❌

No automated tests (`CONTRIBUTING.md`: "There's no automated test suite
yet"). The only sensors are lint, types, the content check and the build. The
UI can be inspected through the Playwright MCP (`.playwright-mcp/` is in
`.gitignore`), but there is no written routine or route list. Data warnings
appear only in the browser console.

### 6. Long-task state ❌

No progress file, task list or session protocol. Commit messages are good
(conventional, descriptive), and work goes through PRs into `main`.

### 7. Review and evaluation ⚠️

A strong reviewer agent (`.claude/agents/code-reviewer.md`, focused on sources
and accuracy) with 46 reports, but both are gitignored, so contributors and
cloud sessions never see them. No CI (`.github/` is missing); Vercel's PR build
runs the content check and types but not lint or format. Reviewer drift: it
lists `*.gov.mt` as Tier 1 (a leftover), and its "source register is
optional" contradicts `CLAUDE.md`'s "Log sources in `docs/data-sources.md`".

### 8. Entropy / drift ⚠️

Top offenders: unused `src/components/ui/ThemeSelector.tsx` and
`src/assets/react.svg`; `scripts/yaml-to-json.js` with the `convert-yaml` and
`dev:yaml` scripts (output unused); `format-files.sh` (duplicates
`npm run format`); `scripts/setup-starter-kit.js`; `terraform/` (Vercel
deploys the site); the `dotenv` dependency (imported nowhere); the stale
READMEs in 2. `LatestUpdatesSection` is unmounted on purpose and documented.

### 9. Safety and permissions ⚠️

`.env*` and `*.tfvars` are gitignored; `env.example` holds only public values.
Hazard: `npm run setup`, advertised in `CLAUDE.md`, runs a wizard that
overwrites `.env.local` and rewrites content files
(`scripts/setup-starter-kit.js`). The only Claude settings file,
`.claude/settings.local.json`, is gitignored and holds only design hooks: no
deny rules for `.env*`, force-push or pushing to `main`. "Ask before commit"
and "PR into main" live only in a maintainer's personal memory.

### 10. Over-engineering ⚠️

The Impeccable design skill (about 1 MB of references, 5 agents) runs a hook
on every Edit/Write and a 30 s deep pass on every Stop: useful for design
work, slow for content or tooling sessions. The reviewer prompt (19 KB) is
long but earns it. `CHANGELOG.md` was abandoned in practice; PR history
replaced it.

## Prioritised plan

| #   | Change                                                                                                                                            | Impact                                      | Effort | Risk    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------ | ------- |
| 1   | Fix the format baseline; lint-staged covers YAML and HTML                                                                                         | `format:check` becomes a usable signal      | S      | Low     |
| 2   | `npm run check` runs everything; `typecheck` script; `engines`                                                                                    | One command says "done"                     | S      | Low     |
| 3   | Remove `npm run setup` (overwrites `.env.local`)                                                                                                  | Removes a destructive command               | S      | Low     |
| 4   | Turn the prose rules in 4 into `check:content` errors with fix-it messages                                                                        | Catches likely agent mistakes at build time | M      | Low     |
| 5   | CI: GitHub Actions runs `npm run check` on PRs and `main`                                                                                         | An independent gate                         | S      | Low     |
| 6   | `AGENTS.md` map (≤100 lines); detail moves to `docs/`; `CLAUDE.md` imports it                                                                     | Faster orientation, one source of truth     | M      | Low     |
| 7   | `docs/agent-workflow.md`, `docs/progress.md`, `docs/tasks.json`, and a check that tasks are never deleted or reworded                             | Sessions can resume; "done" is verified     | S–M    | Low     |
| 8   | Commit the reviewer agent and a review checklist; committed `.claude/settings.json` deny rules                                                    | Same review and guardrails for everyone     | S      | Low     |
| 9   | Remove dead code and stale docs (approved list); archive notes on `DEPLOYMENT-GUIDE.md` and `CHANGELOG.md`                                        | Fewer wrong patterns to copy                | S      | Low–Med |
| 10  | Vitest unit tests for search, guide summaries and interpolation (shares the Vite config; `node --test` can't load TS on Node 20.19 without flags) | Behaviour sensors                           | M      | Low     |

Deferred: a Playwright e2e suite in CI (heavy dependency; the manual
Playwright MCP routine covers it for now), and scoping the Impeccable hooks.

Decisions (2026-12-12): ask before each commit; delete the item 9 list,
including `terraform/`; add Vitest; agents must log sources in
`docs/data-sources.md`, but the reviewer does not flag a missing entry.

## Results (Phase 2, 2026-12-12)

All 10 items are done, one commit each, on branch `chore/agent-harness`.
`npm run check` passes (about 1 minute).

| #   | What changed                                                                                                                                                                                          | Verified by                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 1   | `.prettierignore` skips generated and local agent folders; 9 `index.yaml` files and `index.html` formatted; lint-staged covers YAML and HTML                                                          | `format:check` passes; the YAML parses the same before and after                |
| 2   | `npm run check` (lint, format, task list, tests, content, types, build), `typecheck`, `engines`                                                                                                       | Runs clean end to end                                                           |
| 3   | `npm run setup` removed                                                                                                                                                                               | —                                                                               |
| 4   | `check:content` enforces category wiring, slugs, unlisted guides, `tasks.yaml` references, department groups and topics, office pages and their `services`, phone `tel` values, unresolved `{TOKENS}` | Each rule broken on purpose; every one fired with a fix-it message              |
| 5   | `.github/workflows/check.yml` runs `npm run check` on pull requests and `main`                                                                                                                        | Valid YAML; **not yet run on GitHub**                                           |
| 6   | `AGENTS.md` (80 lines), `docs/architecture.md`, `docs/content-system.md`; `CLAUDE.md` imports `AGENTS.md`                                                                                             | Stale claims removed                                                            |
| 7   | `docs/agent-workflow.md`, `docs/progress.md`, `docs/tasks.json`, `check:tasks` (also in pre-commit), `scripts/smoke-routes.mcp.js`                                                                    | Delete, reword and verification edits fail; status changes pass; smoke run `ok` |
| 8   | Reviewer agent tracked and fixed; `docs/review-checklist.md`; `.claude/settings.json` deny rules                                                                                                      | Only the two intended `.claude` files are tracked                               |
| 9   | Dead code, starter-kit docs, `terraform/` and `dotenv` removed; archive notes on `DEPLOYMENT-GUIDE.md` and `CHANGELOG.md`                                                                             | No references left; 7 smoke routes clean                                        |
| 10  | Vitest 4 (v5 needs Node 22.12+), 18 tests in 4 files                                                                                                                                                  | 3 of 4 deliberate breaks caught (see open items)                                |

### Changed since Phase 2

- **Removed 2026-12-13: `docs/tasks.json`, `check:tasks` and
  `docs/progress.md`.** With several contributors, shared state files in the
  repo had no owners, went stale between branches and made every pull
  request conflict at the same lines. GitHub issues hold the tasks; commit
  messages and pull request descriptions hold what was done and verified.
  Item 7 now leaves only the session protocol in `docs/agent-workflow.md`
  and the smoke script, `scripts/smoke-routes.mcp.js`.

### Still open

- **CI ran green** on pull request #11 and on `main` (2026-12-13). Making
  the Check job required (branch protection) is a GitHub setting for a
  maintainer.
- **The home hub's runtime filter is untested.** `getTaskVerbs` drops tasks
  without a guide, but real data never has one (`check:content` forbids
  it), so the unit test can't see the filter. Testing it needs a small
  refactor to inject data.
- **The content checks read TypeScript with regexes** (`categoryIndexMap`,
  `THREADS`, `OFFICE_GROUPS`). Reformatting those blocks can break the check;
  it fails loudly rather than passing silently.
- The deny rules in `.claude/settings.json` are untested against real
  attempts, such as `git push origin HEAD:main`.
- Deferred: a Playwright e2e suite in CI, and scoping the Impeccable hooks
  (on every edit plus a 30 s pass on every stop).
- Still outside the repo: the departments spec (a claude.ai doc). There is
  no decisions log; dated decisions live in `docs/architecture.md` and this
  file.
- The build prints a Vite warning about a `//` comment in CSS. It predates
  this work.

### Watch for in the next few agent sessions

1. **Facts without sources.** No check can tell whether a fee or phone
   number is right. Watch whether agents log new facts in
   `docs/data-sources.md` and whether the reviewer marks unverified claims.
   If facts slip through, consider making a `sources` field required in the
   office and guide JSON, and checking for it.
2. **Skipping the protocol.** Running the smoke script and writing up
   verification are still prose. If sessions skip them, add a Stop hook
   that reminds the agent to run `npm run check`.
3. **"Done" before the browser.** Watch for claims of done after
   `npm run check` alone, on changes that alter pages. If it happens, add
   the smoke script's result to the review checklist as a required line in
   the pull request description.

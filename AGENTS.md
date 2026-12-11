# AGENTS.md

BetterDavaoCity is an independent, volunteer-built guide to Davao City
government services (React 19, TypeScript, Vite, Tailwind; no backend).
Residents act on what it says, so **a wrong fact is worse than a missing
one**. It is part of the BetterGov.ph movement and is not an official City
site.

This file is a map. Detail lives in the linked docs; don't copy it here.

## Commands

```bash
npm install                 # also installs the pre-commit hook
cp env.example .env.local   # only if .env.local does not exist; never overwrite it
npm run dev                 # http://localhost:5173
npm run check               # lint, format, content checks, tests, types, build
npm test                    # unit tests (Vitest, next to the code: *.test.ts)
npm run check:content       # content wiring checks only
npm run lint:fix && npm run format   # auto-fix style
```

`npm run check` passing is the minimum for "done". CI runs it on every pull
request (`.github/workflows/check.yml`).

## Repo map

| Path                            | What                                                      |
| ------------------------------- | --------------------------------------------------------- |
| `src/App.tsx`                   | Routes                                                    |
| `src/pages/`, `src/components/` | Pages; `components/ui/` holds the shared primitives       |
| `src/data/yamlLoader.ts`        | All content access, types and category wiring             |
| `src/lib/`                      | Markdown loading, search, guide summaries, thread colours |
| `content/services/`             | Service guides: `{category}/index.yaml` + `{page}.md`     |
| `content/government/`           | Departments directory, office pages, officials            |
| `scripts/check-content.js`      | Content rules that fail the build                         |
| `docs/`                         | Architecture, content system, sources, workflow, review   |

## Read before you work

- [docs/agent-workflow.md](docs/agent-workflow.md): the session protocol,
  progress file, task list and browser smoke routes.
- [docs/architecture.md](docs/architecture.md): routing, loading, UI
  primitives, language, environment, code style.
- [docs/content-system.md](docs/content-system.md): how content is wired and
  what `check:content` enforces.
- [CONTENT-GUIDE.md](CONTENT-GUIDE.md): how to write for residents.
- [DESIGN.md](DESIGN.md) and [PRODUCT.md](PRODUCT.md): visual system and
  product intent.
- [docs/data-sources.md](docs/data-sources.md): where every fact comes from.
- [docs/review-checklist.md](docs/review-checklist.md): run it before you
  call anything done.

## Golden rules

1. **Never invent facts.** Fees, requirements, hours, addresses, phone
   numbers, officials and deadlines must come from a source you opened,
   preferably `davaocity.gov.ph` or another `*.gov.ph` site. Log each new
   fact's source in `docs/data-sources.md`. If you can't verify something,
   leave it out and say so.
2. **Don't change product behaviour beyond the task.** If a fix seems to need
   it, stop and ask.
3. **Never touch secrets.** Don't read, write or print `.env*` files or
   `*.tfvars`. Don't change `vercel.json` or deployment settings without
   asking.
4. **Git:** branch off `main` and open a pull request; `main` deploys to
   production. Never push to `main` or force-push. Ask the maintainer before
   each commit. Use Conventional Commits that say why.
5. **Verify, don't assume.** Run `npm run check`, then open the pages you
   changed in a browser at 390 px wide and read the console.
6. **No new dependencies** without saying why and what the cheaper
   alternative was.
7. **Keep this file a map,** under about 100 lines. Detail goes in `docs/`.

## When you make a mistake, add a rule

If a mistake reached review or production, make it impossible next time.
Prefer, in order: a check in `scripts/check-content.js` or a unit test, then
an ESLint rule, then a line here or in the relevant doc. Every check's error
message must say how to fix the problem.

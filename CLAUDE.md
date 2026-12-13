@AGENTS.md

## Claude Code notes

- Project permissions in `.claude/settings.json` block the common ways of
  reading `.env*` files, force-pushing, pushing to `main` and running the
  Vercel CLI. They are a backstop, not a guarantee: other spellings can slip
  past them, so follow the rules in `AGENTS.md` either way, and don't work
  around them.
- Reviews: use the `code-reviewer` agent (`.claude/agents/code-reviewer.md`)
  for a separate review before a pull request. Its reports go to
  `code-reviews/`, which is gitignored.
- Browser checks: use the Playwright MCP against `npm run dev` for the smoke
  routes in `docs/agent-workflow.md`.
- Design work: the Impeccable skill and its hooks are installed locally
  (`.claude/skills/`, not committed). Its rules are in `DESIGN.md`.

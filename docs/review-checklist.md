# Review checklist

Use this before calling a change done, and when reviewing someone else's
(human or agent). Be sceptical: `npm run check` passing proves the build
works, not that the change is right. The full reviewer prompt is
`.claude/agents/code-reviewer.md`; its reports go to `code-reviews/` (kept
local, not committed).

## Intent

- [ ] Restate the task in one sentence. Does the diff do that, all of it, and
      nothing else? Unrequested changes are a finding, even small ones.
- [ ] Did product behaviour change where the task didn't ask for it? (Routes,
      copy, layout, what a resident sees or can tap.)
- [ ] Is it the simplest change that works? No new abstraction, dependency or
      config without a stated reason.

## Facts shown to residents

- [ ] Every new or changed fee, requirement, hour, address, phone number,
      official's name or deadline traces to a source you opened, preferably
      `davaocity.gov.ph` or another `*.gov.ph` site.
- [ ] No placeholder, guessed or "plausible" values. Unknown means "Confirm
      with the office", never a made-up number.
- [ ] Agent-written facts are logged in `docs/data-sources.md`.
- [ ] Phone numbers: the `tel:` dials what is shown (`check:content` covers
      the data files; check any number hard-coded in a component by hand).

## Verified, not assumed

- [ ] `npm run check` passes, and you read its output yourself.
- [ ] You opened every changed page in a browser at 390 px wide: no console
      errors or warnings, nothing overflowing, links and `tel:` work. See the
      smoke routes in [agent-workflow.md](agent-workflow.md).
- [ ] Keyboard and screen reader basics: focus visible, headings in order,
      images have useful `alt`.

## Repo hygiene

- [ ] No `.env*` files, secrets or personal data in the diff.
- [ ] The branch is off `main`, not `main` itself; the commit messages say
      why, not just what.
- [ ] If the change taught us a new rule, it was added as a check (preferred)
      or to `AGENTS.md`.

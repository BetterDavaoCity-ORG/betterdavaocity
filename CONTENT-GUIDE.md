# Content Guide

How to write BetterDavaoCity's service guides and office pages. For how to
submit them, see [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md) (in the
browser) or [CONTRIBUTING.md](CONTRIBUTING.md).

## Table of contents

1. [Who you're writing for](#who-youre-writing-for)
2. [Sources come first](#sources-come-first)
3. [Service guides](#service-guides)
4. [Office pages](#office-pages)
5. [When sources are unclear](#when-sources-are-unclear)
6. [Writing style](#writing-style)
7. [Checklist](#checklist)

## Who you're writing for

A Davao City resident on a phone, often on slow or metered data, who wants to
finish one task: what to bring, how much it costs, where to go, and how long
it takes. Many readers are seniors, persons with disability, or read with
difficulty. Write so they can act without calling or queueing just to ask.

## Sources come first

Every fact a resident relies on (fees, requirements, hours, addresses, phone
numbers, deadlines, eligibility) must trace to a source. Find the source before
you write, not after.

**Use, in this order:**

1. The City's **Citizen's Charter** (2024 revision, Volumes I and II).
2. The office's own page on **davaocity.gov.ph**.
3. **City Government of Davao news** on davaocity.gov.ph.
4. Ordinances and other official documents.

News from outside outlets (SunStar, Edge Davao, and so on) can add context, but
only in an "as reported" callout (see
[When sources are unclear](#when-sources-are-unclear)).

If an official page has been taken down, cite an archived copy from the
[Wayback Machine](https://web.archive.org/) and say so ("archived copy").

Log every source in [docs/data-sources.md](docs/data-sources.md), and list it
in the page's Sources line, marking outside outlets "(as reported)".

## Service guides

A guide lives at `content/services/{category}/{slug}.md`, where `slug` matches
its entry in that category's `index.yaml`.

### Structure

```markdown
# Apply for Local Scholarships — Davao City

One or two sentences: what this is, which office runs it, and how you apply.

---

## 1) Who Can Apply

...

---

## 2) Documents

...

---

## 3) How to Apply

1. First step.
2. Next step.

---

## Contact

- **Office name**
  Room, building, street, Davao City
  Phone: (082) 241-1000 local 247

---

_Sources: [Citizen's Charter, Volume I (2024 revision)](https://...), pp. 12-14;
[Office page](https://...). Last verified: 2026-12-10._
```

- **Title:** start with what the resident wants to do, and end with
  `— Davao City`. See [Writing titles](CONTENT-MANAGEMENT.md#writing-titles).
- **First paragraph:** it becomes the guide's description in listings and
  search, so make it stand alone.
- **Sections:** in the order a resident needs them, separated by `---`. Number
  them (`## 1) …`) when they're steps in a process. Common sections are who
  qualifies, documents, fees, how to apply, and processing time.
- **Contact** comes last, then the **Sources line**, with the page numbers you
  used and the date you last checked them.

## Office pages

An office page is `content/government/departments/{slug}.md`, for an office
listed in that folder's `index.yaml`.

- `# Office name`, then a short paragraph on what the office does and what
  residents go there for.
- `## Everything the City lists for this office`: the services from its
  official page or the Citizen's Charter, in plain words.
- A Sources line, as in service guides.

The office's address, hours, and email go in the matching `{slug}.json`
(`summary`), with their source, not in the Markdown. Its phone numbers come
from the directory in `index.yaml`; the comment at the top of that file
explains each field.

## When sources are unclear

Never fill a gap with a guess. A resident who trusts a wrong fee or phone
number makes a wasted trip.

- **Missing:** say so and point to the office. "The charter does not state an
  amount. Ask the EBSU."
- **Ambiguous:** quote the source and say what's unclear.
- **Sources disagree:** give both, with their dates, and tell readers to
  confirm.
- **Dated:** show the year or school year with any amount or schedule from the
  news ("SY 2025–2026 amounts").

**City news about an ongoing program** (such as this year's scholarship
amounts) goes in the main text, with its year. **One-off events and outside
outlets** go in a callout, so no one mistakes a past event for a standing
service:

```markdown
> **As reported by the City Information Office:** the CAgrO gave free
> fertilizer to 200 durian farmers in April 2024. Confirm with the office.

> **As reported (SunStar Davao, April 2026):** applications ran from April 6
> to 24, 2026. Confirm with the EBSU office.
```

## Writing style

- **Plain words, second person, active voice:** "Bring two valid IDs", not
  "Applicants are required to present valid identification."
- **Spell out acronyms** the first time: "Educational Benefit System Unit
  (EBSU)".
- **Be specific:** exact amounts (₱1,500), dates, room numbers, and how many
  copies.
- **Short paragraphs** and lists that read well on a small screen.
- **Tables** for comparing options (programs, fees, schedules); numbered lists
  for steps.
- **Bold** only the facts people scan for: amounts, deadlines, places.
- **Phone numbers** with the area code: `(082) 241-1000 local 247`.
- **Link** to official portals and forms where residents act.
- Keep it clear the site is independent: describe the City's services, but
  don't write as if you speak for the City.

## Checklist

Before opening a pull request:

- [ ] Every fact has an official source, listed in the Sources line and logged
      in `docs/data-sources.md`.
- [ ] Gaps and conflicts are stated, not guessed; dated news shows its year.
- [ ] The title starts with an action and ends with `— Davao City`.
- [ ] The first paragraph makes sense on its own.
- [ ] Plain language; acronyms spelled out.
- [ ] Links work, and phone numbers match the source exactly.
- [ ] The page reads well at phone width (`npm run dev`, or the pull request's
      preview).

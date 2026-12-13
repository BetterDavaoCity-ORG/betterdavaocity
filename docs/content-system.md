# Content system

Everything a resident reads lives under `content/` and `src/data/`, as
Markdown, YAML and JSON. All access goes through `src/data/yamlLoader.ts`
and `src/lib/markdownLoader.ts`. Writing rules are in
[`CONTENT-GUIDE.md`](../CONTENT-GUIDE.md); sources are logged in
[data-sources.md](data-sources.md).

`npm run check:content` (`scripts/check-content.js`) enforces the wiring
rules marked **(checked)** below, and each error says how to fix it.

## Services (`content/services/`)

1. `src/data/services.yaml`: top-level categories (`category`, `slug`,
   `description`, `icon`). `icon` is a Lucide name and is not shown since the
   civic-blue redesign; topics are marked by their thread colour instead.
2. `content/services/{category}/index.yaml`: the category's pages (`pages:`
   with `name`, `slug`, `description`).
3. `content/services/{category}/{page}.md`: the guide itself.

A page listed in `index.yaml` without a Markdown file renders as "Guide being
written", not as a link (`hasServiceGuide`).

**Adding a category** takes four changes, all **(checked)**:

- an entry in `src/data/services.yaml`;
- `content/services/{slug}/index.yaml`;
- an import and a `categoryIndexMap` entry in `src/data/yamlLoader.ts`;
- a thread colour in `THREADS` in `src/lib/threads.ts`.

Also **(checked)**: slugs are lowercase-kebab-case and unique within a
category, every `.md` is listed in its `index.yaml`, and no guide is starter
kit text.

## Government (`content/government/`)

`src/data/government.yaml` lists the categories. Sections without written
pages show as coming soon (`hasGovernmentContent`). Ask in an issue before
adding a category.

`officials` and `departments` render their own components at
`/government/{slug}` (`SPECIALIZED_CATEGORIES` in `src/pages/Government.tsx`)
instead of the generic listing; their `{slug}.md` supplies only the title
and intro.

- **Departments** (`DepartmentsPage.tsx`): offices come from
  `content/government/departments/index.yaml`, read by `getOffices()` and
  typed as `OfficeEntry`. The file's header comment lists the field rules
  (`group`, `phones`, `contact`, `aliases`, `topic`, `link`, `hidden`,
  `descriptionVerified`, `phoneCaveat`). Every office is searchable from the
  home search. **(checked)**: `group` is an id in `OFFICE_GROUPS`, `topic` is
  a service category, and slugs are unique.
- **Office pages** (`OfficePage.tsx`): `/government/departments/{slug}`
  renders `{slug}.md` (intro, then sections) and an optional `{slug}.json`.
  The JSON's `summary` (see `src/lib/guideSummary.ts`: a fact's `href` makes
  it a link, and `lines` puts several answers in one row) follows the
  directory's phone and head. `services` (`{ category, slug }`) lists the
  guides for what residents do there. **(checked)**: every office `.md` has a
  visible directory entry, `summary.facts` is an array, and every `services`
  entry is a written guide.
- **Officials** (`OfficialsPage.tsx`): data in `officials/officials.json`.

**(checked)**: every `{ display, tel }` phone line in these files dials what
it shows (`tel` is E.164, `+63` and the number without its leading 0).
`src/data/hotlines.ts` is checked the same way.

## Companion JSON and tokens

A Markdown page can have a same-slug JSON file. The loader passes it to
`interpolate()`, which replaces `{TOKEN}` in the Markdown with the JSON value,
then with `VITE_TOKEN` from the environment; otherwise the token is left as
is. **(checked)**: every token has a value in the JSON or in `env.example`.

## Home page data

- `src/data/tasks.yaml`: the "What do you need to do?" hub. Verbs list tasks
  by `category` and `slug`. **(checked)**: each points at a written guide.
  (At runtime a missing one is dropped silently.)
- `src/data/glance.yaml`: "Davao at a glance" figures. Sources are not shown
  on the site. Figures with `verified: false` stay hidden until an official
  source confirms them.
- `src/data/updates.yaml`: changes to this guide, newest first. Read by
  `LatestUpdatesSection`, which is intentionally not mounted at present.
- `src/lib/threads.ts`: one thread colour per service category.

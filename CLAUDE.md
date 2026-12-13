# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server (localhost:5173)
npm run build        # Content check + TypeScript check + Vite production build
npm run check:content # Validate content files (scripts/check-content.js)
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format with Prettier
npm run dev:yaml     # Convert YAML to JSON, then start dev server
npm run setup        # Interactive setup script for new installations
```

Pre-commit hook runs `lint-staged` automatically (ESLint + Prettier on staged files).

## Architecture

This is a React 19 + TypeScript + Vite app for Philippine Local Government Units (LGUs). It uses React Router, Tailwind CSS, and a YAML-based content system.

### Routing

`src/App.tsx` defines these routes:

- `/` — Home page
- `/services` / `/services/:category` — Services listing
- `/services/:category/:documentSlug` — Service guide (Document viewer)
- `/government` / `/government/:category` — Government section listing
- `/government/:category/:documentSlug` — Government page (Document viewer)
- `/hotlines` — Emergency and office hotlines
- `/history` — Short history of the city
- `/:documentSlug` / `/:lang/:documentSlug` — Document viewer (markdown content, used by both services and government)

### Content System

Content is stored as YAML and Markdown files under `content/`. Two parallel content trees exist:

#### Services (`content/services/`)

1. **`src/data/services.yaml`** — Top-level service categories (`category`, `slug`, `description`, `icon`). The `icon` field (a Lucide icon name) is not shown since the civic-blue redesign, which marks topics with their thread colour instead. If icons return, import each Lucide icon by name (never `import * as`, which bundles the whole set); the old name-to-icon map is `src/lib/icons.ts` in git history.
2. **`content/services/{category-slug}/index.yaml`** — Lists pages under each category (`pages:` array with `name`, `slug`, `description`).
3. **`content/services/{category-slug}/{page-slug}.md`** — Actual markdown content for each service page.

When adding a new service category, you must:

- Add an entry to `src/data/services.yaml`
- Create `content/services/{slug}/index.yaml`
- Add the static import and mapping entry to `src/data/yamlLoader.ts` (`categoryIndexMap`)

#### Government (`content/government/`)

1. **`src/data/government.yaml`** — Top-level government categories (`category`, `slug`, `description`, `icon`).
2. **`content/government/{category-slug}/index.yaml`** — Lists pages under each category.
3. **`content/government/{category-slug}/{page-slug}.md`** — Markdown content for each department/office page.

When adding a new government category, you must:

- Add an entry to `src/data/government.yaml`
- Create `content/government/{slug}/index.yaml`
- Add the static import and mapping entry to `src/data/yamlLoader.ts` (`categoryIndexMap`, shared with services)

#### Specialized government pages

`officials` and `departments` render their own page components at `/government/{slug}` (`SPECIALIZED_CATEGORIES` in `src/pages/Government.tsx`) instead of the generic listing. Their `{slug}.md` supplies only the title and intro.

- **Departments** (`DepartmentsPage.tsx`): offices come from `content/government/departments/index.yaml`, read by `getOffices()` and typed as `OfficeEntry` in `yamlLoader.ts`. Its header comment lists the field rules (`group`, `phones`, `contact`, `aliases`, `topic`, `link`, `hidden`, `descriptionVerified`, `phoneCaveat`). `group` must be an id in `OFFICE_GROUPS`; an unknown one logs a dev warning and lands under "Other offices". Every office is also searchable from the home search.
- **Office pages** (`OfficePage.tsx`): `/government/departments/{slug}` renders `content/government/departments/{slug}.md` (intro, then sections) with an optional `{slug}.json`. The JSON's `summary` (see `src/lib/guideSummary.ts`; a fact's `href` makes it a link; `lines` puts several answers, such as two emails, in one row) follows the directory's phone and head, and `services` (`{ category, slug }`) lists the service guides done at the office. Bad shapes and unknown services log dev warnings.
- **Officials** (`OfficialsPage.tsx`): data in `officials.json`.

YAML files are parsed at build time (`yamlAsData` in `vite.config.ts`): import them without `?raw` and use the data directly; `js-yaml` never ships to the browser.

Markdown files are loaded dynamically via `import()` in `src/lib/markdownLoader.ts`. `rehype-raw` (a large HTML parser) is fetched only for Markdown that contains HTML tags. The title is extracted from the first `# Heading` and the description from the first prose paragraph after it, with inline Markdown stripped.

#### Home page data

- **`src/data/tasks.yaml`**: the "I want to…" hub. Verbs (Apply, Pay and renew, …) list tasks by `category` and `slug`. Tasks whose Markdown guide does not exist are dropped automatically.
- **`src/data/glance.yaml`**: "Davao at a glance" figures and their sources. Sources are not shown on the site. Figures with `verified: false` are hidden until an official source confirms them. Log sources in `docs/data-sources.md`.
- **`src/data/updates.yaml`**: changes to this guide, newest first. Read by `LatestUpdatesSection`, which is currently not mounted on the home page.
- **`src/lib/threads.ts`**: one Melting Pot thread colour per service category. Add an entry when adding a category.

Service pages listed in a category `index.yaml` without a Markdown file render as "Guide being written", not as links (`hasServiceGuide` in `src/data/yamlLoader.ts`).

#### Companion JSON files

A markdown page can have an optional companion JSON file with the same slug (e.g. `executive.md` + `executive.json`). The loader attempts to import the JSON and passes it to `interpolate()`, which replaces `{PLACEHOLDER}` tokens in the markdown. Resolution order: JSON value → `VITE_<KEY>` env var → unchanged token.

Example: `{MAYOR}` in the markdown is replaced with the `MAYOR` value from `executive.json`, or `VITE_MAYOR` if no JSON file exists.

### Internationalization

- No i18n library: `t()` in `src/hooks/useTranslation.ts` looks up a dotted key in the bundled `src/locales/en/common.json` (i18next was removed to save about 15KB gzipped per page)
- `LanguageType` in `src/types/index.ts` is kept for future multilingual support (unused while the site is English-only)
- **English-only for now (decided 2026-11-28):** the site redesign hard-codes English UI copy in components and removed the language switcher. Older strings still go through `t()`. If Bisaya or Filipino is planned, move component copy into `common.json` keys first, then add i18next back behind the same `t()` keys, with the new language's file and a language detector.

### Environment Variables

The app uses `VITE_GOVERNMENT_NAME` (referenced in `Services.tsx`) for branding. Additional env vars are configured via the setup script.

### UI Components

Reusable primitives live in `src/components/ui/`: `Section`, `Heading`, `Text`, `Card`, `ListItem`, `Breadcrumbs`, `ScrollToTop`, `PhoneLines` (tappable `tel:` lists of `PhoneLine`s; pass `label` so screen readers can tell links apart). Use these instead of raw HTML elements for consistency.

### Code Style

- Single quotes, 2-space indentation, trailing commas (ES5), semicolons, 80-char line width (enforced by Prettier)
- Arrow functions omit parens for single arguments

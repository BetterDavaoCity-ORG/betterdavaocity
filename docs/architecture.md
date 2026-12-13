# Architecture

A React 19, TypeScript, Vite and Tailwind CSS single-page app with no
backend. Content is Markdown, YAML and JSON in the repo; Vercel builds `main`
to production and every pull request to a preview.

## Routing

`src/App.tsx` holds one `routes` list, used for rendering and by
`SiteInsights` for analytics route patterns. Every page except Home is lazy
loaded.

| Route                                    | Page                                                            |
| ---------------------------------------- | --------------------------------------------------------------- |
| `/`                                      | `Home`                                                          |
| `/services`, `/services/:category`       | `Services` (listing, search)                                    |
| `/services/:category/:documentSlug`      | `Document` (service guide)                                      |
| `/government`, `/government/:category`   | `Government` (listing, or a specialised page; see content docs) |
| `/government/:category/:documentSlug`    | `Document` (government page; office pages use `OfficePage`)     |
| `/hotlines`, `/history`                  | `Hotlines`, `History`                                           |
| `/:documentSlug`, `/:lang/:documentSlug` | `Document`                                                      |

`vercel.json` rewrites every path to `index.html`.

## Source layout

| Path                     | What lives there                                                              |
| ------------------------ | ----------------------------------------------------------------------------- |
| `src/pages/`             | One component per route or specialised page                                   |
| `src/components/ui/`     | Shared primitives (below)                                                     |
| `src/components/layout/` | Navbar, Footer, banners, header search, text size                             |
| `src/components/home/`   | Home page sections                                                            |
| `src/data/`              | Category YAML, home data, `hotlines.ts`, `yamlLoader.ts` (all content access) |
| `src/lib/`               | Markdown loading and rendering, search, guide summaries, thread colours       |
| `content/`               | The site's content; see [content-system.md](content-system.md)                |
| `scripts/`               | `check-content.js`, `check-tasks.js`, `smoke-routes.mcp.js`, asset generators |

## Loading

- **YAML** is parsed at build time (`yamlAsData` in `vite.config.ts`). Import
  it without `?raw` and use the data directly; `js-yaml` never ships to the
  browser.
- **Markdown** loads on demand through `import()` in
  `src/lib/markdownLoader.ts`, with its optional companion JSON. The title is
  the first `# Heading`; the description is the first prose paragraph after
  it, with inline Markdown stripped.
- `rehype-raw` (a large HTML parser) is fetched only for Markdown that
  contains HTML tags.
- Existence checks (`hasServiceGuide`, office pages) use
  `import.meta.glob` without loading the files, so guides stay out of the
  main bundle.

## UI primitives

`src/components/ui/`: `Section`, `Heading`, `Text`, `PageHeader`,
`SheetBand`, `RuledList`, `Breadcrumbs`, `ScrollToTop`, `ErrorBanner`,
`ExternalLink`, and `PhoneLines` (tappable `tel:` lists of `PhoneLine`s; pass
`label` so screen readers can tell the links apart). Use these rather than raw HTML for consistency. Visual
rules are in [`DESIGN.md`](../DESIGN.md).

If Lucide icons return, import each by name; never `import * as`, which
bundles the whole set.

## Language

English only (decided 2026-11-28). There is no i18n library: `t()` in
`src/hooks/useTranslation.ts` looks up a dotted key in the bundled
`src/locales/en/common.json` (i18next was removed to save about 15KB gzipped
per page). The redesign hard-codes English UI copy in components; older
strings still use `t()`. To add Bisaya or Filipino: move component copy into
`common.json` keys first, then add i18next back behind the same `t()` keys,
with the new language's file and a language detector. `LanguageType` in
`src/types/index.ts` is kept for that (unused while the site is
English-only).

## Environment

`VITE_*` variables, listed with their live values in `env.example`, feed
branding, SEO and Markdown `{TOKENS}` (`VITE_GOVERNMENT_NAME`, for example).
Copy it to `.env.local` for development. Production values are set in Vercel.

## Code style

Prettier enforces single quotes, 2-space indent, ES5 trailing commas,
semicolons and an 80-character line, with single-argument arrow functions
written without parentheses. ESLint covers TS/TSX with the recommended and
react-hooks rules. The pre-commit hook runs both on staged files.

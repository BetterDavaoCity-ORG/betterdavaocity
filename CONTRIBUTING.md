# Contributing to BetterDavaoCity

Thanks for helping make Davao City's government services easier to find and
understand. Whether you fix one phone number or write a whole guide, every
contribution helps a resident get something done without queueing just to ask.

BetterDavaoCity is an unofficial, volunteer-built guide, part of the
[BetterGov.ph](https://bettergov.ph) civic-tech movement and forked from the
[betterlocalgov](https://github.com/iyanski/betterlocalgov) starter kit. It is
not run or endorsed by the City Government.

## Table of contents

- [Our principles](#our-principles)
- [Ways to contribute](#ways-to-contribute)
- [Reporting bugs and requesting features](#reporting-bugs-and-requesting-features)
- [Before you start](#before-you-start)
- [Development setup](#development-setup)
- [Making changes](#making-changes)
- [Testing](#testing)
- [Commit messages](#commit-messages)
- [Pull request process](#pull-request-process)
- [Code of conduct and license](#code-of-conduct-and-license)

## Our principles

From [PRODUCT.md](PRODUCT.md#product-principles):

1. **Tasks before org charts.** Organize around what a resident needs to do,
   not which office does it.
2. **Every fact has a source.** Unsourced content doesn't ship. Mark gaps as
   unverified instead of guessing.
3. **Built for the hardest conditions first.** A cheap phone, a weak
   connection, an older reader, a screen reader.
4. **Clearly independent.** Never present the site as the City Government or
   imply the City endorses it.
5. **Easy to contribute to.** Content stays in plain files anyone can edit and
   review.

## Ways to contribute

- **Fix content**: outdated requirements, fees, hours, phone numbers, or links.
- **Write a guide**: pages marked "Guide being written" still need one.
- **Verify facts** against official sources.
- **Report bugs**, including accessibility problems on phones and screen
  readers.
- **Improve the code**: features, performance, accessibility.
- **Review pull requests** for accuracy and clarity.

You don't need to code to edit content: you can do it all in your browser. See
[CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md).

Found a security problem? Don't open an issue; follow
[SECURITY.md](SECURITY.md).

## Reporting bugs and requesting features

Search [existing issues](https://github.com/BetterDavaoCity-ORG/betterdavaocity/issues)
first, then open a new one if needed.

<!-- TODO: Add issue templates (.github/ISSUE_TEMPLATE/) and link them here. -->

- **Bugs:** the page URL, steps to reproduce, what you expected and what
  happened, and your device and browser. Screenshots help.
- **Wrong information:** the page, the correct detail, and **a link to the
  official source**. Content changes without a source can't be merged.
- **Ideas:** the problem residents have and your proposed change. Discuss
  anything large before building it.

## Before you start

To avoid duplicate work, search open issues and pull requests for the page or
feature you have in mind. Then **claim it**: comment on the issue (or open one)
saying you're taking it, and wait to be assigned. Don't start on an issue
assigned to someone else, and comment if you have to drop one.

For a whole service category, claim it in one issue rather than page by page.

If a claimed issue has no activity for 14 days, a maintainer may reassign it.

## Development setup

**Prerequisites:** Node.js 20.19+ or 22.12+ (required by Vite 7), npm, and Git.

<!-- TODO: Add an "engines" field to package.json so npm warns on older Node
versions. -->

Fork the repository, then:

```bash
git clone https://github.com/YOUR-USERNAME/betterdavaocity.git
cd betterdavaocity
git remote add upstream https://github.com/BetterDavaoCity-ORG/betterdavaocity.git
npm install                 # also installs the pre-commit hook
cp env.example .env.local
npm run dev                 # http://localhost:5173
```

Organization members can clone the main repository directly and use `origin`
in place of `upstream`.

## Making changes

### Branches

`main` is the live site: every merge deploys to production, so changes only
reach it through a reviewed pull request. Branch off `main`:

```bash
git fetch upstream
git checkout -b content/davao-business upstream/main
```

| Prefix     | Use for                         | Example                  |
| ---------- | ------------------------------- | ------------------------ |
| `content/` | Service guides and office pages | `content/davao-business` |
| `feat/`    | New features or pages           | `feat/departments-page`  |
| `fix/`     | Bug fixes                       | `fix/header-overflow`    |
| `page/`    | Work on a single page           | `page/home`              |

### Content

- Follow [CONTENT-GUIDE.md](CONTENT-GUIDE.md): plain English, written for
  residents on phones, in your own words.
- Log each new fact's source in [docs/data-sources.md](docs/data-sources.md).
- List official office contacts only, never private individuals' details.
- Editing in the browser? Follow
  [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md).

Adding a **service category** takes four changes in one pull request:

1. An entry in `src/data/services.yaml` (`category`, `slug`, `description`,
   `icon`).
2. `content/services/{slug}/index.yaml`, listing its guides.
3. An import and a `categoryIndexMap` entry in `src/data/yamlLoader.ts`.
4. A thread colour in `src/lib/threads.ts`.

Government categories are listed in `src/data/government.yaml` and are set up
differently; ask in an issue before adding one.

### Code

- Use the components in `src/components/ui/` instead of raw HTML elements.
- Pages must work on slow mobile data, with a screen reader, and with a
  keyboard. See [DESIGN.md](DESIGN.md).
- Style is enforced by Prettier and ESLint, and the pre-commit hook formats
  staged files. To run them by hand:

```bash
npm run lint          # or lint:fix
npm run format        # or format:check
```

## Testing

There's no automated test suite yet. Before opening a pull request, run:

```bash
npm run lint
npm run build   # content checks, type check, and production build
```

Then check the pages you changed in `npm run dev` at phone width.

<!-- TODO: Decide whether to add a test framework (e.g. Vitest). -->

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/); the scope is
optional. Common types: `content`, `feat`, `fix`, `docs`, `refactor`, `perf`,
`chore`.

```
content: correct interview and orientation scope on scholarships page
feat(departments): add treasurer and civil registrar pages
fix(layout): stop header overflowing on narrow screens
```

## Pull request process

1. Make sure `npm run lint` and `npm run build` pass.
2. Open a pull request against `main`. Say what changed and why, add
   screenshots for visual changes, and link the issue (`Closes #123`).
3. Check your change on the pull request's preview deployment. For a pull
   request from a fork, the preview appears once a maintainer approves it.
4. For content, link the official source for each new or changed fact.
5. If AI tools wrote or substantially changed the work, say so.
6. Address review feedback by pushing to the same branch. A maintainer merges
   once it's approved.

<!-- TODO: Add a CI workflow and a pull request template (.github/). -->

## Code of conduct and license

Everyone taking part is expected to follow our
[Code of Conduct](CODE_OF_CONDUCT.md). Many contributors are volunteers and
first-timers, so be respectful and constructive.

This project is released under [CC0 1.0 Universal](LICENSE). By contributing,
you dedicate your work to the public domain and confirm you have the right to.

# Editing Content on GitHub

This guide shows you how to edit BetterDavaoCity's content in your web browser,
using GitHub. You don't need to install anything or write code.

Every change is reviewed in a pull request, with its own preview of the site,
before it goes live. You can't break the live site by following these steps.

For how to write a guide (tone, templates, and what to include), see
[CONTENT-GUIDE.md](CONTENT-GUIDE.md). For the wider process, see
[CONTRIBUTING.md](CONTRIBUTING.md).

## Table of contents

1. [What you need](#what-you-need)
2. [Where content lives](#where-content-lives)
3. [Editing a file](#editing-a-file)
4. [Writing a new service guide](#writing-a-new-service-guide)
5. [Office pages and officials](#office-pages-and-officials)
6. [Sources](#sources)
7. [Writing titles](#writing-titles)
8. [Markdown basics](#markdown-basics)
9. [Troubleshooting](#troubleshooting)

## What you need

- A free [GitHub account](https://github.com/signup)
- An official source for every fact you add or change (see [Sources](#sources))

## Where content lives

```
content/
├── government/
│   ├── departments/     # Office directory (index.yaml) and office pages
│   └── officials/       # Elected officials (officials.json)
└── services/
    ├── agriculture-fisheries/
    ├── business/
    ├── disaster-preparedness/
    ├── education/
    ├── environment/
    ├── garbage-waste-disposal/
    ├── health-services/
    ├── housing-land-use/
    ├── infrastructure-public-works/
    └── social-welfare/
```

Each service category folder holds:

- **`index.yaml`**: the list of guides in that category.
- **`{slug}.md`**: one guide, written in [Markdown](#markdown-basics). The file
  name matches the guide's `slug` in `index.yaml`.

## Editing a file

### 1. Open the file and edit it

Go into `content`, then the folder you need, and click the file. Click the
**pencil icon** (Edit this file) at the top right, then make your changes.

If you aren't a member of the project, GitHub will say it needs to create a
copy of the repository (a "fork") for you. That's expected; continue.

### 2. Save as a new branch

Click **Commit changes…** and write a short message saying what you changed,
for example `content: update scholarship requirements`.

- **Members:** choose **Create a new branch for this commit and start a pull
  request**. Never choose "Commit directly to the `main` branch".
- **Everyone else:** click **Propose changes**.

### 3. Open the pull request

On the next page, say what changed and link the official source for each fact.
Then click **Create pull request**.

A preview link to the site with your change appears in the pull request after a
few minutes (for a pull request from a fork, once a maintainer approves it);
open it and check your page. A maintainer will review it and may
ask for changes. To make them, open the file again **on your branch** (not
`main`), edit it, and commit to that same branch. The pull request updates
automatically.

## Writing a new service guide

Pages listed in a category's `index.yaml` without a guide show on the site as
"Guide being written". To write one:

1. Check that no one else is writing it (see
   [CONTRIBUTING.md](CONTRIBUTING.md#before-you-start)).
2. Open the category folder and click **Add file** → **Create new
   file**.
3. Name it with the page's exact `slug` from `index.yaml`, plus `.md`, for
   example `apply-for-local-scholarships.md`.
4. Write the guide using the service page template in
   [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
5. Save it as a new branch and open a pull request, as in
   [Editing a file](#editing-a-file).

To add a guide that isn't listed yet, also add it to `index.yaml` **on the same
branch**: after your first commit, open `index.yaml` on your new branch, add an
entry, and choose **Commit directly to** your branch.

```yaml
pages:
  - name: 'Apply for local scholarships'
    slug: 'apply-for-local-scholarships'
    description: 'How to apply for scholarships from the City.'
```

Adding a whole new **category** needs code changes; ask in an issue, or see
[CONTRIBUTING.md](CONTRIBUTING.md#content).

## Office pages and officials

- **Office directory:** `content/government/departments/index.yaml` lists every
  City office with its group, head, and phone numbers. The comment at the top
  of the file explains each field. Copy phone numbers exactly as the City
  publishes them.
- **Office pages:** `content/government/departments/{slug}.md` is the page's
  text, and the matching `{slug}.json` holds its summary facts (address, hours,
  email) with their source, and the service guides handled there.
- **Officials:** names, photos, and contacts are in
  `content/government/officials/officials.json`.

These files are strict about format. If you're unsure, describe the change in
an issue and a maintainer will make it.

## Sources

Every fact a resident relies on (fees, requirements, hours, addresses, phone
numbers, deadlines, eligibility) needs an official source: the Citizen's
Charter, the office's page or City Government news on davaocity.gov.ph, or an
ordinance. See [CONTENT-GUIDE.md](CONTENT-GUIDE.md#sources-come-first) for the
order to use them in.

- Link the source in your pull request.
- Log it in [docs/data-sources.md](docs/data-sources.md).
- If you can't confirm something, leave it out or mark it as needing
  verification. Don't guess.

## Writing titles

Start guide titles with what the resident wants to do:
**[action verb] + [service] + [who or why, if needed]**.

| ✅ Do                                      | ❌ Avoid                         |
| ------------------------------------------ | -------------------------------- |
| Apply for a Health Card for work or study  | Health Card Application Process  |
| Secure a Sanitary Permit for your business | Sanitary Permit Requirements     |
| Access educational support programs        | LGU Educational Support Services |

Keep titles to about 5–10 words, and descriptions in `index.yaml` to one or two
sentences.

## Markdown basics

```markdown
# Page title (once, at the top)

## Section heading

### Smaller heading

**Bold** and _italic_ text

- Bullet point
- Another bullet point

1. Numbered step
2. Next step

[Link text](https://example.com)

| Column 1 | Column 2 |
| -------- | -------- |
| Cell     | Cell     |

> A note or caution
```

## Troubleshooting

**The pencil icon is missing or greyed out.** Make sure you're signed in to
GitHub and viewing a file, not a folder.

**My change isn't on the live site.** Changes go live a few minutes after a
maintainer approves and merges the pull request.

**I made a mistake.** Edit the file again on your branch and commit the
correction; the pull request updates. If it's already merged, open an issue
describing the mistake.

**The page looks wrong after my edit.** Compare your file with a similar guide
that works, and check the [Markdown basics](#markdown-basics).

**I'm stuck.** Open an
[issue](https://github.com/BetterDavaoCity-ORG/betterdavaocity/issues)
describing what you're trying to do, and a maintainer will help.

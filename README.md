# BetterDavaoCity

An independent, volunteer-built guide to Davao City government services. It
reorganizes the City's public information around what residents need to do, in
plain language, and links every fact back to its official source.

BetterDavaoCity is **unofficial**. It is not run or endorsed by the City
Government of Davao. It is part of the [BetterGov.ph](https://bettergov.ph)
civic-tech movement.

**Live site: [betterdavaocity.org](https://betterdavaocity.org/)**

## What's on the site

- **Service guides** in ten categories (health, education, business, social
  welfare, and more), each covering who qualifies, what to bring, how much it
  costs, where to go, and how long it takes.
- **Departments:** a directory of every City office with the phone numbers the
  City publishes, plus office pages.
- **Officials:** the Mayor, Vice Mayor, congressional representatives, and City
  Council by district.
- **Hotlines** and a short **history** of the city.

Pages are built for residents on phones and slow connections, including seniors
and screen reader users. The site is in English for now.

## Quick start

Requires Node.js 20.19+ or 22.12+, npm, and Git.

```bash
git clone https://github.com/BetterDavaoCity-ORG/betterdavaocity.git
cd betterdavaocity
npm install
cp env.example .env.local
npm run dev                 # http://localhost:5173
```

To contribute, fork the repository first; see
[CONTRIBUTING.md](CONTRIBUTING.md).

### Scripts

| Command                 | What it does                                             |
| ----------------------- | -------------------------------------------------------- |
| `npm run dev`           | Start the development server                             |
| `npm run build`         | Check content, type-check, and build for production      |
| `npm run preview`       | Serve the production build locally                       |
| `npm run lint`          | Run ESLint (`lint:fix` to auto-fix)                      |
| `npm run format`        | Format with Prettier (`format:check` to check only)      |
| `npm run check:content` | Check hotline `tel:` links and leftover starter-kit text |

## How it works

A React 19, TypeScript, Vite, and Tailwind CSS app with no backend. Content is
plain Markdown and YAML, so it can be edited and reviewed on GitHub.

```
content/
├── services/{category}/     # index.yaml + one Markdown file per guide
└── government/
    ├── departments/         # Office directory (index.yaml) and office pages
    └── officials/           # officials.json
src/
├── data/                    # Categories, home page data, YAML loader
├── pages/                   # Page components
├── components/              # Layout, sections, and ui/ primitives
└── lib/                     # Markdown loader and helpers
docs/data-sources.md         # Where every fact comes from
```

Every merge to `main` deploys to production on Vercel, and every pull request
gets a preview deployment. Pull requests from forks get theirs once a
maintainer approves the deployment.

## Contributing

Contributions are welcome, and you don't need to code to help.

- [CONTRIBUTING.md](CONTRIBUTING.md): how to contribute, step by step
- [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md): editing content in your
  browser
- [CONTENT-GUIDE.md](CONTENT-GUIDE.md): how to write a guide
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and [SECURITY.md](SECURITY.md)

## More documentation

- [PRODUCT.md](PRODUCT.md): who the site serves and its principles
- [DESIGN.md](DESIGN.md): the design system
- [docs/data-sources.md](docs/data-sources.md): the source register
- [AGENTS.md](AGENTS.md): the entry point for AI coding agents
- [docs/architecture.md](docs/architecture.md) and
  [docs/content-system.md](docs/content-system.md): how the site is built

## License

[CC0 1.0 Universal](LICENSE): the code and content are dedicated to the public
domain.

## Acknowledgments

- Built on [betterlocalgov](https://github.com/iyanski/betterlocalgov) by
  [iyanski](https://github.com/iyanski) and contributors, the LGU starter kit
  this project is forked from. To start a site for your own city, begin there.
- Part of the [BetterGov.ph](https://bettergov.ph) movement of volunteer-built,
  citizen-first government portals.
- UI components from [@bettergov/kapwa](https://github.com/bettergovph/kapwa),
  icons from [Lucide](https://lucide.dev/).
- Thanks to everyone who has
  [contributed](https://github.com/BetterDavaoCity-ORG/betterdavaocity/graphs/contributors).

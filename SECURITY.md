# Security Policy

BetterDavaoCity is a static website: it has no user accounts, no login, and
collects no personal data. (The weather and exchange-rate strip loads data from
Open-Meteo and ExchangeRate-API, which see visitors' IP addresses.) Its biggest risk is residents being sent to the
wrong place, so we treat tampered content as a security issue too.

## Reporting a vulnerability

**Please don't report security problems in a public issue.** Instead, report
them privately through GitHub:

1. Go to the repository's
   [Security tab](https://github.com/BetterDavaoCity-ORG/betterdavaocity/security).
2. Click **Report a vulnerability** and fill in the form.

Only maintainers can see the report. Please include:

- What the problem is and where (page URL or file)
- Steps to reproduce it
- What an attacker could do with it

We're volunteers, so we can't promise fixed response times, but we'll
acknowledge your report as soon as we can, keep you updated, and credit you
when it's fixed if you'd like.

## What to report

- **Tampered or malicious content:** a hotline, phone number, payment detail,
  or link that has been changed to send residents somewhere harmful (for
  example, a scammer's number or a fake payment page).
- **Script injection:** HTML or JavaScript in content or data files that runs
  in visitors' browsers.
- **Leaked secrets:** API keys, tokens, or passwords committed to the
  repository.
- **Vulnerable dependencies** that affect the live site.

For an honest mistake in content, such as an outdated fee or office hours, open
a normal issue instead; see [CONTRIBUTING.md](CONTRIBUTING.md).

## Supported versions

Only the live site, [betterdavaocity.org](https://betterdavaocity.org/), built
from the `main` branch, is supported.

## For contributors

- Never commit `.env.local` or any real keys. Variables starting with `VITE_`
  are built into the public site, so never put secrets in them.
- Link only to official sources. Don't add HTML or scripts to Markdown unless
  a maintainer asks for it.
- Reviewers check every changed phone number, payment detail, and link against
  its official source before merging.

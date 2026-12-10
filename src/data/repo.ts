// One place for the public repository, so "Report a mistake" and
// "Contribute" links cannot drift apart when the repo moves.
export const REPO_URL =
  'https://github.com/BetterDavaoCity-ORG/betterdavaocity';

// BetterDavaoCity.org's own Facebook page (not the City Government's). Kept
// here rather than in VITE_FACEBOOK_URL, whose starter-kit placeholder may
// still be set. The footer link is hidden if this is emptied.
export const FACEBOOK_URL: string = 'https://www.facebook.com/betterdavaocity/';

/** Pre-filled GitHub issue for a resident reporting an outdated fact. */
export function correctionIssueUrl(subject = '') {
  return `${REPO_URL}/issues/new?title=${encodeURIComponent(
    `Correction: ${subject}`
  )}`;
}

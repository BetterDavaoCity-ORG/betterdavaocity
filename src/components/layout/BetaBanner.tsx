import { useState } from 'react';
import { X } from 'lucide-react';
import { FACEBOOK_URL, correctionIssueUrl } from '../../data/repo';

// Bump the suffix to show the banner again to visitors who closed it, e.g.
// after a large content update.
const STORAGE_KEY = 'bd_beta_banner_dismissed_v1';

function wasDismissed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Site-wide notice that the guide is still being built. It sits under the
 * header, not above the hotline bar, so emergency numbers stay first.
 * Closing it is remembered on this device. Remove the banner from App.tsx
 * once every service category has at least one finished guide.
 */
export default function BetaBanner() {
  const [dismissed, setDismissed] = useState(wasDismissed);

  if (dismissed) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Storage blocked; the banner just returns on the next visit.
    }
    setDismissed(true);
    // The close button disappears with the banner, so move focus to the
    // page content instead of letting it fall back to <body>.
    document.getElementById('main')?.focus();
  };

  return (
    <div
      role="region"
      aria-label="Site status"
      className="bg-primary-50 border-b border-navy-200"
    >
      <div className="site-container flex items-start gap-3 py-2.5">
        <span className="slug shrink-0 mt-0.5 px-2 py-0.5 rounded-sm bg-navy-900 text-white text-xs font-bold">
          Beta
        </span>
        <p className="flex-1 text-sm leading-relaxed text-navy-800">
          <strong className="font-semibold text-navy-900">
            This site is still being built.
          </strong>{' '}
          Some guides are incomplete, so confirm details with the office before
          you go.{' '}
          <a
            href={correctionIssueUrl('')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
          >
            Report a mistake on GitHub
          </a>
          {FACEBOOK_URL && (
            <>
              {' '}
              or{' '}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
              >
                message us on Facebook
              </a>
            </>
          )}
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close site status notice"
          className="shrink-0 inline-flex items-center justify-center size-11 -my-2 -mr-2 rounded-sm text-navy-600 hover:text-navy-900 hover:bg-primary-100 transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

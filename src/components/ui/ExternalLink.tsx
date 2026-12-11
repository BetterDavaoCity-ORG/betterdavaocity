import { type AnchorHTMLAttributes } from 'react';

/**
 * A link to another site, opened in a new tab. Screen readers hear "(opens
 * in a new tab)", so nobody lands in a tab whose Back button does nothing
 * without warning. Use it for every link that opens a new tab.
 */
export default function ExternalLink({
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

import { type AnchorHTMLAttributes } from 'react';

/**
 * A link to another site, opened in a new tab. Screen readers hear "(opens
 * in a new tab)", so nobody lands in a tab whose Back button does nothing
 * without warning. Use it for every link that opens a new tab.
 */
export default function ExternalLink({
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

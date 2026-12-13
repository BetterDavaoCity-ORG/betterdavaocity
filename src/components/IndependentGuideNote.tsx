import { useId } from 'react';
import { correctionIssueUrl } from '../data/repo';
import SheetBand from './ui/SheetBand';
import ExternalLink from './ui/ExternalLink';

/**
 * The note under every guide and office page: this site is independent,
 * confirm with the official source, and report what is wrong.
 */
export default function IndependentGuideNote({
  pageTitle,
  confirmWhat = 'fees and requirements',
}: {
  /** Names the page in the correction report. */
  pageTitle: string;
  /** What to confirm with the official source. */
  confirmWhat?: string;
}) {
  const titleId = useId();
  return (
    <aside aria-labelledby={titleId} className="mt-12">
      <SheetBand id={titleId} title="This is an independent guide" />
      <p className="px-4 sm:px-5 py-4 bg-primary-50 rounded-sm text-base leading-relaxed text-navy-800">
        Always confirm {confirmWhat} with the official source linked on this
        page. Spotted something outdated?{' '}
        <ExternalLink
          href={correctionIssueUrl(pageTitle)}
          className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
        >
          Report a mistake
        </ExternalLink>
        .
      </p>
    </aside>
  );
}

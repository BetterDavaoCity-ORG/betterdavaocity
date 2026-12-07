import { correctionIssueUrl } from '../data/repo';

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
  return (
    <aside className="mt-10 max-w-[72ch] rounded-lg border border-primary-100 bg-primary-50 px-5 py-4 text-base leading-relaxed text-gray-800">
      <strong className="text-gray-900">This is an independent guide.</strong>{' '}
      Always confirm {confirmWhat} with the official source linked on this page.
      Spotted something outdated?{' '}
      <a
        href={correctionIssueUrl(pageTitle)}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary-600 underline underline-offset-2"
      >
        Report a mistake
      </a>
      .
    </aside>
  );
}

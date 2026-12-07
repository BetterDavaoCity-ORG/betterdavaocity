import { ArrowUpRight } from 'lucide-react';
import type { GuideSummaryData } from '../lib/guideSummary';
import SheetBand from './ui/SheetBand';

/**
 * The guide at a glance, as a fact box: where, how long, how much, how long
 * it lasts, with its source and the one action that does the task. Fact
 * labels are mono column heads, like a data table.
 */
export default function GuideSummary({
  summary,
}: {
  summary: GuideSummaryData;
}) {
  return (
    <section aria-labelledby="guide-summary-title" className="not-prose my-8">
      <SheetBand id="guide-summary-title" title="At a glance" />
      <div className="border-x border-b border-navy-900 bg-white">
        <dl>
          {summary.facts.map(fact => (
            <div
              key={fact.label}
              className="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-x-5 gap-y-1 px-4 sm:px-5 py-3.5 border-t border-navy-200 first:border-t-0"
            >
              <dt className="slug text-navy-500 sm:pt-1">{fact.label}</dt>
              <dd className="text-base md:text-lg leading-relaxed text-navy-900 font-semibold">
                {fact.value}
                {fact.verified === false && (
                  <span className="stamp-unverified ml-2 align-middle font-bold">
                    Needs verification
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        {(summary.source || summary.action) && (
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 py-4 border-t border-navy-900 bg-navy-50">
            {summary.source && (
              <p className="text-sm text-navy-700">
                <span className="slug text-navy-500 mr-2">Source</span>
                <a
                  href={summary.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900"
                >
                  {summary.source.label}
                </a>
              </p>
            )}
            {summary.action && (
              <a
                href={summary.action.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 min-h-12 px-5 rounded-sm bg-primary-600 hover:bg-primary-700 text-white font-bold transition-colors"
              >
                {summary.action.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

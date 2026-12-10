import { ArrowUpRight, MapPin } from 'lucide-react';
import type { GuideSummaryData } from '../lib/guideSummary';
import { useId } from 'react';
import PhoneLines from './ui/PhoneLines';
import SheetBand from './ui/SheetBand';

/** A fact's link, if it is one we allow: https:, mailto: or tel:. */
function safeHref(href: unknown, label: string): string | undefined {
  if (href === undefined) return undefined;
  if (typeof href === 'string' && /^(https:\/\/|mailto:|tel:)/i.test(href)) {
    return href;
  }
  if (import.meta.env.DEV) {
    console.warn(
      `Summary fact "${label}": href must start with https://, mailto: or tel:.`
    );
  }
  return undefined;
}

const MAPS_PLACE = /^https:\/\/www\.google\.com\/maps\/place\/([^/]+)\//;

/**
 * A fact's Google Maps link and the place name to read out: a Google Maps
 * place link is used as is, anything else is searched for.
 */
function safeMap(
  map: unknown,
  label: string
): { href: string; name: string } | undefined {
  if (map === undefined) return undefined;
  if (typeof map === 'string' && map.trim()) {
    const value = map.trim();
    const place = MAPS_PLACE.exec(value);
    if (place) {
      return {
        href: value,
        name: decodeURIComponent(place[1].replace(/\+/g, ' ')),
      };
    }
    if (!/^https?:/i.test(value)) {
      return {
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`,
        name: value,
      };
    }
  }
  if (import.meta.env.DEV) {
    console.warn(
      `Summary fact "${label}": map must be a place name or a https://www.google.com/maps/place/ link.`
    );
  }
  return undefined;
}

/** A fact's text, as a link when it has an allowed `href`. */
function FactText({
  value,
  href: rawHref,
  label,
}: {
  value: string;
  href?: string;
  label: string;
}) {
  const href = safeHref(rawHref, label);
  if (!href) return <>{value}</>;
  const external = href.startsWith('https://');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="break-words text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
    >
      {value}
      {external && (
        <>
          <ArrowUpRight
            className="ml-1 inline h-4 w-4 align-[-0.125em]"
            aria-hidden="true"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}

function UnverifiedStamp() {
  return (
    <span className="stamp-unverified ml-2 align-middle font-bold">
      Needs verification
    </span>
  );
}

/**
 * The guide at a glance, as a fact box: where, how long, how much, how long
 * it lasts, with its source and the one action that does the task. Fact
 * labels are mono column heads, like a data table.
 */
export default function GuideSummary({
  summary,
  label = 'At a glance',
  phoneLabel,
}: {
  summary: GuideSummaryData;
  /** The box's heading. */
  label?: string;
  /** Who phone facts reach, read by screen readers on each number. */
  phoneLabel?: string;
}) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className="not-prose my-8">
      <SheetBand id={titleId} title={label} />
      <div className="border-b border-navy-200">
        <dl>
          {summary.facts.map((fact, i) => {
            const map = safeMap(fact.map, fact.label);
            const lines = Array.isArray(fact.lines)
              ? fact.lines.filter(line => typeof line?.value === 'string')
              : [];
            return (
              <div
                key={`${i}-${fact.label}`}
                className="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-x-5 gap-y-1 py-3.5 border-t border-navy-200 first:border-t-0"
              >
                <dt className="slug text-navy-500 sm:pt-1">{fact.label}</dt>
                <dd className="text-base md:text-lg leading-relaxed text-navy-900 font-semibold">
                  {fact.phones?.length ? (
                    <PhoneLines
                      phones={fact.phones}
                      label={phoneLabel}
                      className="-my-3 font-normal"
                    />
                  ) : lines.length ? (
                    // Several answers to one label (two emails): one line
                    // each, each with its own link and stamp.
                    <ul className="space-y-1">
                      {lines.map((line, j) => (
                        <li key={`${j}-${line.value}`}>
                          <FactText
                            value={line.value}
                            href={line.href}
                            label={fact.label}
                          />
                          {line.verified === false && <UnverifiedStamp />}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <FactText
                      value={fact.value}
                      href={fact.href}
                      label={fact.label}
                    />
                  )}
                  {map && (
                    // Opens the Maps app on most phones, where residents can get
                    // directions or share the pin.
                    <a
                      href={map.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      // Starts with the visible text, so voice control can
                      // click it by what it says (WCAG 2.5.3).
                      aria-label={`Open in Google Maps: ${map.name} (opens in a new tab)`}
                      className="group mt-1 flex w-fit min-h-11 items-center gap-1.5 text-base font-semibold text-primary-700 hover:text-primary-900"
                    >
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="underline underline-offset-4 group-hover:decoration-2">
                        Open in Google Maps
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  {fact.verified === false && <UnverifiedStamp />}
                </dd>
              </div>
            );
          })}
        </dl>
        {(summary.source || summary.action) && (
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 py-4 border-t border-navy-200">
            {summary.source && (
              <p className="text-sm text-navy-700">
                <span className="slug text-navy-500 mr-2">Source</span>
                <a
                  href={summary.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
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

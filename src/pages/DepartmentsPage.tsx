import { useEffect, useId, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SheetBand from '../components/ui/SheetBand';
import PhoneLines from '../components/ui/PhoneLines';
import SEO from '../components/SEO';
import { type MarkdownContent } from '../lib/markdownLoader';
import {
  OFFICE_GROUPS,
  getOffices,
  normalizeForSearch,
  officeHref,
  officeSearchText,
  serviceCategories,
  type OfficeEntry,
} from '../data/yamlLoader';
import { threadClass } from '../lib/threads';
import { cn } from '../lib/utils';
import ExternalLink from '../components/ui/ExternalLink';

interface DepartmentsPageProps {
  markdownContent: MarkdownContent;
  breadcrumbs: { label: string; href: string }[];
  documentSlug: string;
}

const groupAnchor = (id: string) => `group-${id}`;

const countLabel = (n: number) => `${n} ${n === 1 ? 'office' : 'offices'}`;

/** ISO date to "December 7, 2026", or null when missing or malformed. */
function formatDate(iso?: string): string | null {
  if (!iso) return null;
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

const linkClass =
  'font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2';

// "Call a hotline" links are the one place hotline red marks a link.
const hotlineLinkClass =
  'font-semibold text-hotline-deep underline underline-offset-4';

const topicNames = new Map(
  serviceCategories.categories.map(c => [c.slug, c.category])
);

/**
 * One office as a ruled row: name and arrow (or status), then the
 * description, the topic's swatch and name and, from md, the phone lines in
 * a right column. A linked row is one tap target through an overlay on the
 * name link; the phone links sit above the overlay, so no link is nested in
 * another.
 */
function OfficeRow({ office }: { office: OfficeEntry }) {
  const href = officeHref(office);
  // A description waits for its source before it is shown in the list.
  const description =
    office.descriptionVerified === false ? undefined : office.description;
  // A topic swatch only marks an office that has a page to go to.
  const topicName = href && office.topic ? topicNames.get(office.topic) : null;
  const hasPhones = Boolean(office.phones?.length || office.phoneCaveat);

  return (
    <li
      id={`office-${office.slug}`}
      // Focusable from script only, so a link to #office-{slug} can move
      // focus to the row it scrolls to.
      tabIndex={-1}
      className={cn(
        'relative grid grid-cols-1 py-4 border-t border-navy-200 first:border-t-0',
        hasPhones &&
          'md:grid-cols-[minmax(0,1fr)_minmax(16rem,26rem)] md:gap-x-10',
        href && 'group'
      )}
    >
      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-x-3">
          <h3
            className={cn(
              'min-w-0 break-words text-lg font-bold leading-snug text-balance',
              href
                ? 'text-navy-900 group-hover:text-primary-700 group-hover:underline underline-offset-4'
                : 'text-navy-600'
            )}
          >
            {href ? (
              <Link to={href} className="after:absolute after:inset-0">
                {office.name}
              </Link>
            ) : (
              office.name
            )}
          </h3>
          {href ? (
            <ArrowRight
              className="h-5 w-5 shrink-0 self-center text-primary-600 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          ) : (
            <span className="slug shrink-0 text-right text-navy-500">
              Page being written
            </span>
          )}
        </div>
        {description && (
          <p className="mt-1 max-w-[68ch] text-sm leading-relaxed text-navy-700">
            {description}
          </p>
        )}
        {topicName && office.topic && (
          <p className="slug mt-1.5 flex items-center gap-2 text-navy-500">
            <span
              className={cn('size-2.5 shrink-0', threadClass(office.topic))}
              aria-hidden="true"
            />
            {topicName}
          </p>
        )}
      </div>
      {hasPhones && (
        <div className="min-w-0 md:-mt-3">
          {office.phones && office.phones.length > 0 && (
            <PhoneLines phones={office.phones} label={office.name} />
          )}
          {office.phoneCaveat && (
            <p className="text-sm leading-relaxed text-navy-700">
              <span className="font-semibold text-navy-900">Note:</span>{' '}
              {office.phoneCaveat}
            </p>
          )}
        </div>
      )}
    </li>
  );
}

export default function DepartmentsPage({
  markdownContent,
  breadcrumbs,
}: DepartmentsPageProps) {
  const directory = useMemo(() => getOffices(), []);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const filterId = useId();
  const countId = useId();
  const { hash } = useLocation();

  // React Router does not scroll to a #fragment, and ScrollToTop sends a new
  // page to the top. A link to an office row (#office-{slug}, from the "More
  // offices" column) or a group lands on it here instead, once the page is
  // drawn; scroll-padding-top on html keeps it clear of the sticky header.
  useEffect(() => {
    if (!hash) return;
    // A malformed escape (#office-%E0) makes decodeURIComponent throw; fall
    // back to the raw fragment rather than blanking the page.
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // Keep the raw fragment.
    }
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ block: 'start' });
    if (target.tabIndex === -1) target.focus({ preventScroll: true });
  }, [hash]);

  const searchIndex = useMemo(
    () =>
      directory.pages.map(office => ({
        office,
        text: officeSearchText(office),
      })),
    [directory]
  );

  const needle = normalizeForSearch(query.trim());
  const matches = needle
    ? searchIndex.filter(entry => entry.text.includes(needle))
    : searchIndex;
  const filtering = needle.length > 0;

  // An office whose group is not on the list (a typo in index.yaml) still
  // shows, under "Other offices", rather than vanishing from the page.
  const knownGroups = new Set<string>(OFFICE_GROUPS.map(group => group.id));
  const groups = [
    ...OFFICE_GROUPS.map(group => ({
      id: group.id as string,
      heading: group.heading as string,
      offices: matches
        .filter(entry => entry.office.group === group.id)
        .map(entry => entry.office),
    })),
    {
      id: 'other',
      heading: 'Other offices',
      offices: matches
        .filter(entry => !knownGroups.has(entry.office.group))
        .map(entry => entry.office),
    },
  ].filter(group => group.offices.length > 0);

  const setQuery = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('q', value);
    else next.delete('q');
    // Typing should not leave a history entry per keystroke.
    setSearchParams(next, { replace: true });
  };

  const checked = formatDate(directory.asOf);
  const title = markdownContent.title ?? 'Departments and offices';
  const acronyms = directory.pages
    .map(office => office.acronym)
    .filter(Boolean)
    .join(', ');
  const typed = query.trim();
  // Echo at most 40 characters, so a pasted paragraph cannot push the
  // message off the screen.
  const echo = typed.length > 40 ? `${typed.slice(0, 40)}…` : typed;

  return (
    <>
      <SEO
        title={title}
        description={markdownContent.description}
        keywords={`Davao City offices, departments, phone numbers, ${acronyms}`}
      />
      <div className="site-container py-6 md:py-10">
        <PageHeader
          breadcrumbs={breadcrumbs}
          title={title}
          lead={markdownContent.description}
          meta={
            <>
              <span>{countLabel(directory.pages.length)}</span>
              {checked && <span>Checked {checked}</span>}
            </>
          }
        />

        <div role="search" className="max-w-xl">
          <label
            htmlFor={filterId}
            className="block text-lg font-bold text-navy-900 mb-2"
          >
            Find an office
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-navy-500"
              aria-hidden="true"
            />
            <input
              id={filterId}
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-describedby={countId}
              autoComplete="off"
              spellCheck={false}
              placeholder="e.g. treasurer, civil registry, CHO"
              className="h-12 w-full rounded-sm border border-navy-900 bg-white pl-10 pr-4 text-base text-navy-900 placeholder:text-navy-500 focus:outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500"
            />
          </div>
          <p
            id={countId}
            role="status"
            className={
              filtering && matches.length > 0
                ? 'mt-2 text-sm text-navy-700'
                : 'sr-only'
            }
          >
            {filtering
              ? matches.length > 0
                ? `${matches.length} ${matches.length === 1 ? 'office matches' : 'offices match'}.`
                : `No office matches “${echo}”.`
              : `${countLabel(directory.pages.length)}.`}
          </p>
        </div>

        <div className="mt-4 max-w-[72ch] space-y-1 text-sm leading-relaxed text-navy-700">
          <p className="text-base text-navy-800">
            In an emergency,{' '}
            <a href="tel:911" className={hotlineLinkClass}>
              call 911
            </a>{' '}
            or{' '}
            <Link to="/hotlines" className={hotlineLinkClass}>
              see all hotlines
            </Link>
            .
          </p>
          {checked && directory.sources.length > 0 && (
            <p>
              Offices and phone numbers checked on {checked} against the City's{' '}
              {directory.sources.map((source, i) => (
                <span key={source.url}>
                  {i > 0 &&
                    (i === directory.sources.length - 1 ? ' and ' : ', ')}
                  <ExternalLink href={source.url} className={linkClass}>
                    {source.label}
                  </ExternalLink>
                </span>
              ))}
              , and the offices' own City pages.
            </p>
          )}
        </div>

        {!filtering && (
          <nav aria-labelledby="office-groups-heading" className="mt-10">
            <SheetBand
              id="office-groups-heading"
              title="Offices by what they do"
            />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-10 border-b border-navy-200">
              {groups.map(group => (
                <li
                  key={group.id}
                  className="border-t border-navy-200 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 lg:[&:nth-child(-n+4)]:border-t-0"
                >
                  <a
                    href={`#${groupAnchor(group.id)}`}
                    className="group grid min-h-11 h-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 py-3"
                  >
                    <span className="font-semibold leading-snug text-navy-900 group-hover:text-primary-700 group-hover:underline underline-offset-4">
                      {group.heading}
                    </span>
                    <span className="slug text-navy-500">
                      {group.offices.length}
                      <span className="sr-only">
                        {group.offices.length === 1 ? ' office' : ' offices'}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {filtering && matches.length === 0 && (
          <section aria-labelledby="no-office-heading" className="mt-10">
            <SheetBand
              id="no-office-heading"
              title={`No office matches “${echo}”`}
            />
            <p className="max-w-[72ch] pb-2 text-base leading-relaxed text-navy-800">
              Check the spelling, or try part of the office&rsquo;s name, such
              as “treasurer” or “permit”.{' '}
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  // This button disappears with the message; keep focus on
                  // the filter instead of losing it to the page.
                  document.getElementById(filterId)?.focus();
                }}
                className={cn(linkClass, 'min-h-11')}
              >
                Show all offices
              </button>
              , or{' '}
              <Link to="/hotlines" className={hotlineLinkClass}>
                see all hotlines
              </Link>
              .
            </p>
          </section>
        )}

        {groups.map(group => (
          <section
            key={group.id}
            id={groupAnchor(group.id)}
            aria-labelledby={`${groupAnchor(group.id)}-heading`}
            className="mt-10 md:mt-14"
          >
            <SheetBand
              id={`${groupAnchor(group.id)}-heading`}
              title={group.heading}
              slug={countLabel(group.offices.length)}
            />
            <ul className="border-b border-navy-200">
              {group.offices.map(office => (
                <OfficeRow key={office.slug} office={office} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

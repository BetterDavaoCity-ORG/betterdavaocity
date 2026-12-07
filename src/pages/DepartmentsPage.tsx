import { useId, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import PhoneLines from '../components/ui/PhoneLines';
import SEO from '../components/SEO';
import { type MarkdownContent } from '../lib/markdownLoader';
import {
  OFFICE_GROUPS,
  getOffices,
  normalizeForSearch,
  officeHref,
  officeSearchText,
  type OfficeEntry,
} from '../data/yamlLoader';
import { threadClass } from '../lib/threads';
import { cn } from '../lib/utils';

interface DepartmentsPageProps {
  markdownContent: MarkdownContent;
  breadcrumbs: { label: string; href: string }[];
  documentSlug: string;
}

const groupAnchor = (id: string) => `group-${id}`;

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
  'font-semibold text-primary-600 underline underline-offset-2 hover:text-primary-800';

/**
 * One office row: thread, name, description, phone lines, chevron. The whole
 * row is a tap target through an overlay on the name link; the phone links
 * sit above that overlay, so no link is nested in another.
 */
function OfficeRow({ office }: { office: OfficeEntry }) {
  const href = officeHref(office);
  // A description waits for its source before it is shown in the list.
  const description =
    office.descriptionVerified === false ? undefined : office.description;
  // A topic thread only marks an office that has somewhere to go.
  const thread =
    href && office.topic ? threadClass(office.topic) : 'bg-gray-300';

  return (
    <li
      id={`office-${office.slug}`}
      className={cn(
        'relative flex items-start gap-3.5 px-4 sm:px-5 py-4 border-t border-gray-100 first:border-t-0 scroll-mt-24',
        href && 'group hover:bg-primary-50'
      )}
    >
      <span
        className={cn('mt-1 w-1.5 h-7 rounded-full shrink-0', thread)}
        aria-hidden="true"
      />
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-semibold leading-snug text-balance">
          {href ? (
            <Link
              to={href}
              className="text-gray-900 group-hover:text-primary-700 after:absolute after:inset-0"
            >
              {office.name}
            </Link>
          ) : (
            <span className="text-gray-900">{office.name}</span>
          )}
        </h3>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-gray-700">
            {description}
          </p>
        )}
        {office.phones && office.phones.length > 0 && (
          <PhoneLines
            phones={office.phones}
            label={office.name}
            className="mt-1"
          />
        )}
        {office.phoneCaveat && (
          <p className="text-sm leading-relaxed text-gray-700">
            <span className="font-semibold">Note:</span> {office.phoneCaveat}
          </p>
        )}
        {!href && (
          <span className="inline-block mt-2 text-xs font-semibold rounded-sm border border-dashed border-gray-400 text-gray-700 px-2 py-0.5">
            Page being written
          </span>
        )}
      </div>
      {href && (
        <ChevronRight
          className="mt-1 h-5 w-5 shrink-0 text-primary-500"
          aria-hidden="true"
        />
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

  return (
    <>
      <SEO
        title={title}
        description={markdownContent.description}
        keywords={`Davao City offices, departments, phone numbers, ${acronyms}`}
      />
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-6" items={breadcrumbs} />
        <Heading level={1} size={2}>
          {title}
        </Heading>
        {markdownContent.description && (
          <p className="max-w-[72ch] text-base leading-relaxed text-gray-700 text-pretty">
            {markdownContent.description}
          </p>
        )}
        {checked && directory.sources.length > 0 && (
          <p className="mt-2 max-w-[72ch] text-sm text-gray-700">
            Offices and phone numbers checked on {checked} against the City's{' '}
            {directory.sources.map((source, i) => (
              <span key={source.url}>
                {i > 0 && (i === directory.sources.length - 1 ? ' and ' : ', ')}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {source.label}
                </a>
              </span>
            ))}
            , and the offices' own City pages.
          </p>
        )}
        <p className="mt-2 max-w-[72ch] text-base text-gray-800">
          In an emergency,{' '}
          <a
            href="tel:911"
            className="font-semibold text-red-700 underline underline-offset-2"
          >
            call 911
          </a>{' '}
          or{' '}
          <Link
            to="/hotlines"
            className="font-semibold text-red-700 underline underline-offset-2"
          >
            see all hotlines
          </Link>
          .
        </p>

        <div className="mt-8 max-w-4xl" role="search">
          <label htmlFor={filterId} className="block font-bold text-base mb-2">
            Find an office
          </label>
          <div className="relative">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[1.125rem] w-[1.125rem] text-gray-600 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={filterId}
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-describedby={countId}
              autoComplete="off"
              placeholder="Try: treasurer, civil registry, CHO"
              className="w-full h-12 border border-gray-300 rounded-lg pl-10 pr-4 text-base text-gray-900 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <p
            id={countId}
            role="status"
            className={cn(
              'mt-2 text-sm text-gray-700',
              !filtering && 'sr-only'
            )}
          >
            {filtering
              ? `${matches.length} ${matches.length === 1 ? 'office matches' : 'offices match'}.`
              : `${directory.pages.length} offices.`}
          </p>
        </div>

        {!filtering && (
          // Phones scroll the pills sideways (as in the task hub) instead
          // of stacking eight rows above the list.
          <nav
            aria-label="Office groups"
            className="mt-6 max-w-4xl -mx-5 sm:mx-0"
          >
            <ul className="flex gap-2 overflow-x-auto px-5 pb-1 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {groups.map(group => (
                <li key={group.id} className="shrink-0">
                  <a
                    href={`#${groupAnchor(group.id)}`}
                    className="inline-flex min-h-11 items-center whitespace-nowrap px-3 rounded-md border border-gray-200 bg-white text-sm font-semibold text-primary-600 hover:bg-primary-50 hover:border-primary-200"
                  >
                    {group.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {filtering && matches.length === 0 && (
          <p className="mt-6 max-w-[72ch] text-base text-gray-800">
            No office matches “{query.trim()}”.{' '}
            <button
              type="button"
              onClick={() => setQuery('')}
              className={cn(linkClass, 'min-h-11')}
            >
              Clear the search
            </button>
            , or{' '}
            <Link
              to="/hotlines"
              className="font-semibold text-red-700 underline underline-offset-2"
            >
              see all hotlines
            </Link>
            .
          </p>
        )}

        {groups.map(group => (
          <section
            key={group.id}
            id={groupAnchor(group.id)}
            aria-labelledby={`${groupAnchor(group.id)}-heading`}
            className="mt-10 max-w-4xl scroll-mt-24"
          >
            <Heading level={2} size={4} className="mb-3">
              <span id={`${groupAnchor(group.id)}-heading`}>
                {group.heading}
              </span>
            </Heading>
            <ul className="bg-white border border-gray-200 rounded-lg">
              {group.offices.map(office => (
                <OfficeRow key={office.slug} office={office} />
              ))}
            </ul>
          </section>
        ))}
      </Section>
    </>
  );
}

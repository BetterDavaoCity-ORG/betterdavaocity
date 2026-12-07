import { useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { getTypographyTheme } from '../lib/typographyThemes';
import { type MarkdownContent } from '../lib/markdownLoader';
import PageHeader from '../components/ui/PageHeader';
import SheetBand from '../components/ui/SheetBand';
import { ArrowRight, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import BarangayFinder, {
  type DistrictArea,
} from '../components/officials/BarangayFinder';

interface OfficialsPageProps {
  markdownContent: MarkdownContent;
  breadcrumbs: { label: string; href: string }[];
  documentSlug: string;
}

/** One office phone line: what to show, what to dial, and any local. */
interface PhoneLine {
  display: string;
  /** E.164 number for the tel: link, e.g. +63822411000. */
  tel: string;
  note?: string;
}

interface CongressionalRep {
  district: string;
  name: string;
  photo?: string;
}

interface CouncilMember {
  name?: string;
  vacant?: boolean;
  /** Standing committees this member chairs. */
  chairs?: string[];
}

interface CouncilDistrict {
  district: string;
  members: CouncilMember[];
}

interface ExOfficioMember {
  name: string;
  role: string;
  /** ISO date the member took the seat, per the council's member list. */
  since?: string;
  chairs?: string[];
}

/** One standing committee and who leads it, for the committee list. */
interface CommitteeChair {
  committee: string;
  chair: string;
  /** Where the chair sits: a district (linked) or a citywide role. */
  seat: string;
  districtAnchor?: string;
}

/** "Committee chair (July 2025 list): Health; Social Services". Committee
 * names contain commas, so they are split with semicolons. The date names the
 * official list the chairs come from, which may since have changed. */
function ChairsLine({ chairs, asOf }: { chairs?: string[]; asOf?: string }) {
  if (!chairs?.length) return null;
  return (
    <span className="mt-0.5 block text-sm font-normal text-navy-700">
      Committee chair{asOf ? ` (${asOf} list)` : ''}: {chairs.join('; ')}
    </span>
  );
}

interface OfficialsData {
  GOVERNMENT_NAME?: string;
  LAST_UPDATED?: string;
  MAYOR?: string;
  HONORIFIC_TITLE?: string;
  VICE_MAYOR?: string;
  /** As printed by the City directory; kept for the source record. */
  MAYOR_CONTACT?: string;
  VICE_MAYOR_CONTACT?: string;
  /** The same numbers, split into lines a phone can dial. */
  MAYOR_PHONES?: PhoneLine[];
  VICE_MAYOR_PHONES?: PhoneLine[];
  MAYOR_PHOTO?: string;
  VICE_MAYOR_PHOTO?: string;
  /** ISO date of the standing committee list the `chairs` come from. */
  COMMITTEES_AS_OF?: string;
  congressionalReps?: CongressionalRep[];
  councilDistricts?: CouncilDistrict[];
  districtAreas?: DistrictArea[];
  exOfficioMembers?: ExOfficioMember[];
}

/** ISO date ("2026-12-05") to "December 5, 2026", or null when missing or
 * malformed, so a typo in the JSON hides the line instead of printing
 * "Invalid Date". */
function formatLastUpdated(
  dateStr?: string,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
): string | null {
  if (!dateStr) return null;
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', options);
}

/** "Hon. Name", or '' when the name is missing, so a blank JSON value never
 * renders a bare "Hon.". */
function withHonorific(honorific: string, name?: string): string {
  const trimmed = name?.trim();
  return trimmed ? `${honorific}${trimmed}` : '';
}

type MarkdownComponents = ReturnType<typeof createMarkdownComponents>;

// List markers are styled under .markdown-content (index.css). Defined at
// module level so React keeps the same component between renders.
function Prose({
  content,
  components,
}: {
  content: string;
  components: MarkdownComponents;
}) {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

// The lead sits inside PageHeader's <p>, so the Markdown renders inline: no
// wrapping paragraph, bold kept plain like the rest of the lead, and links
// styled like the page's other text links.
const LEAD_COMPONENTS: Components = {
  p: ({ children }) => <>{children}</>,
  strong: ({ children }) => <>{children}</>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900"
    >
      {children}
    </a>
  ),
};

function InlineMarkdown({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={LEAD_COMPONENTS}>
      {content}
    </ReactMarkdown>
  );
}

function parseSections(content: string): { heading: string; body: string }[] {
  const parts = content.split(/^(?=# (?!#))/m);
  return parts
    .map(part => {
      const match = part.match(/^# (.+)\n/);
      const heading = match ? match[1].trim() : '';
      const body = match ? part.slice(match[0].length).trim() : part.trim();
      return { heading, body };
    })
    .filter(s => s.body);
}

const NAME_SUFFIXES = new Set(['jr', 'sr', 'ii', 'iii', 'iv', 'v']);

function getInitials(name: string): string {
  const words = name
    .replace(/^Hon\.\s*/, '')
    .split(/\s+/)
    .filter(w => w && !NAME_SUFFIXES.has(w.replace(/\./g, '').toLowerCase()));
  if (words.length === 0) return '';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return `${first}${last}`.toUpperCase();
}

function OfficialPhoto({
  src,
  name,
  sizeClassName,
  className = '',
}: {
  src?: string;
  name: string;
  sizeClassName: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <div
      className={`${sizeClassName} rounded-sm overflow-hidden flex items-center justify-center shrink-0 ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt=""
          className="w-full h-full object-cover object-top"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden="true" className="font-mono font-medium">
          {getInitials(name)}
        </span>
      )}
    </div>
  );
}

/** One person, photo beside name: used for the citywide row and for each
 * district's member of Congress, so both read as the same kind of entry. */
function PersonRow({
  name,
  role,
  photo,
  phones = [],
}: {
  name: string;
  role: string;
  photo?: string;
  phones?: PhoneLine[];
}) {
  return (
    <div
      className={`flex gap-4 ${phones.length > 0 ? 'items-start' : 'items-center'}`}
    >
      <OfficialPhoto
        src={photo}
        name={name}
        sizeClassName="w-16 h-16 md:w-20 md:h-20 text-lg"
        className="bg-navy-50 text-navy-700 border border-navy-200"
      />
      <div className="min-w-0">
        <p className="text-sm text-navy-700">{role}</p>
        <h3 className="text-lg font-bold text-navy-900 leading-snug text-balance break-words">
          {name}
        </h3>
        {phones.length > 0 && (
          <ul className="mt-2 space-y-0.5 text-sm text-navy-700">
            {phones.map(line => (
              <li
                key={line.tel}
                className="flex flex-wrap items-center gap-x-2"
              >
                <a
                  href={`tel:${line.tel}`}
                  className="group inline-flex min-h-11 items-center gap-2 font-mono text-base font-medium tabular-nums text-navy-900 hover:text-primary-700"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-hotline"
                    aria-hidden="true"
                  />
                  <span className="underline decoration-navy-200 underline-offset-4 group-hover:decoration-primary-700">
                    {line.display}
                  </span>
                </a>
                {line.note && <span>{line.note}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const districtAnchor = (district: string) =>
  `district-${district.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export default function OfficialsPage({
  markdownContent,
  breadcrumbs,
  documentSlug,
}: OfficialsPageProps) {
  const data = (markdownContent.data ?? {}) as OfficialsData;
  const markdownComponents = createMarkdownComponents(
    getTypographyTheme('default')
  );

  const gov = data.GOVERNMENT_NAME ?? '';
  const honorific = data.HONORIFIC_TITLE ? `${data.HONORIFIC_TITLE} ` : '';
  const mayor = withHonorific(honorific, data.MAYOR);
  const viceMayor = withHonorific(honorific, data.VICE_MAYOR);
  // Drop entries with no name so a blank row never reaches the page; a seat
  // marked `vacant` stays and reads "Vacant seat".
  const congressionalReps = (data.congressionalReps ?? []).filter(r =>
    r.name?.trim()
  );
  const councilDistricts = (data.councilDistricts ?? []).map(c => ({
    ...c,
    members: c.members.filter(m => m.vacant || m.name?.trim()),
  }));
  const lastUpdated = formatLastUpdated(data.LAST_UPDATED);
  // Districts in data order; a district shows if it has a rep or a council.
  const districts = [
    ...new Set([
      ...congressionalReps.map(r => r.district),
      ...councilDistricts.map(c => c.district),
    ]),
  ];

  // Barangays by district, from the City's barangay directory.
  const districtAreas = data.districtAreas ?? [];
  const exOfficioMembers = (data.exOfficioMembers ?? []).filter(m =>
    m.name?.trim()
  );
  const areasByDistrict = new Map(
    districtAreas.map(d => [d.district, d.areas.map(a => a.name).join(', ')])
  );

  // The committee list's date, shown wherever chairs appear.
  const committeesAsOf = formatLastUpdated(data.COMMITTEES_AS_OF);
  const chairsAsOf =
    formatLastUpdated(data.COMMITTEES_AS_OF, {
      year: 'numeric',
      month: 'long',
    }) ?? undefined;

  // Every standing committee with its chair, from the members' `chairs`.
  const committeeChairs: CommitteeChair[] = [
    ...councilDistricts.flatMap(({ district, members }) =>
      members.flatMap(m =>
        (m.chairs ?? []).map(committee => ({
          committee,
          chair: withHonorific(honorific, m.name),
          seat: `${district} councilor`,
          districtAnchor: districtAnchor(district),
        }))
      )
    ),
    ...exOfficioMembers.flatMap(m =>
      (m.chairs ?? []).map(committee => ({
        committee,
        chair: withHonorific(honorific, m.name),
        seat: m.role,
      }))
    ),
  ].sort((a, b) => a.committee.localeCompare(b.committee));

  const sections = parseSections(markdownContent.content);
  const sectionMap = Object.fromEntries(sections.map(s => [s.heading, s.body]));

  // The names live in officials.json. If that file fails to load (a dropped
  // connection), the loader still returns the Markdown with empty data; say
  // so instead of showing an empty page.
  const hasOfficials = Boolean(mayor || viceMayor || districts.length);

  const footLink =
    'font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900';
  const officialsLead = sectionMap['Officials'] ? (
    <InlineMarkdown content={sectionMap['Officials']} />
  ) : undefined;

  return (
    <>
      <SEO
        title={markdownContent.title || documentSlug}
        description={
          markdownContent.description || `Government officials of ${gov}`
        }
        keywords="mayor, vice mayor, city council, sangguniang panlungsod, congress, legislative district, councilor, local government"
      />
      <div className="site-container py-6 md:py-10">
        <PageHeader
          breadcrumbs={breadcrumbs}
          title={markdownContent.title || 'Officials'}
          lead={officialsLead}
          meta={lastUpdated ? <span>Updated {lastUpdated}</span> : undefined}
        />

        {!hasOfficials && (
          <section role="alert" aria-labelledby="officials-error-title">
            <SheetBand
              id="officials-error-title"
              title="The list of officials didn't load"
            />
            <div className="pb-2 text-base leading-relaxed text-navy-800">
              <p>Check your internet connection, then reload the page.</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 min-h-12 rounded-sm bg-primary-600 px-6 font-bold text-white hover:bg-primary-700"
              >
                Reload the page
              </button>
            </div>
          </section>
        )}

        {/* 1. Lead: the resident picks their district. */}
        {districts.length > 0 && (
          <section
            id="find-district"
            aria-labelledby="find-district-heading"
            className="scroll-mt-24"
          >
            <SheetBand id="find-district-heading" title="Who represents you?" />
            <div className="border-b border-navy-200">
              <div className="py-5">
                <p className="max-w-[65ch] text-base leading-relaxed text-navy-800">
                  {gov} has {districts.length} congressional districts. Pick
                  yours to see its member of Congress and its city councilors.
                </p>
                <nav aria-label="Districts" className="mt-4">
                  <ul className="grid grid-cols-1 sm:grid-cols-3 border border-navy-900">
                    {districts.map(district => {
                      const areas = areasByDistrict.get(district);
                      return (
                        <li
                          key={district}
                          className="border-t border-navy-900 first:border-t-0 sm:border-t-0 sm:border-l sm:first:border-l-0"
                        >
                          <a
                            href={`#${districtAnchor(district)}`}
                            className="group grid h-full min-h-14 grid-cols-[minmax(0,1fr)_auto] content-start items-baseline gap-x-3 gap-y-0.5 px-4 py-3 hover:bg-primary-50"
                          >
                            <span className="text-lg font-bold leading-tight text-navy-900 group-hover:text-primary-700 group-hover:underline underline-offset-4">
                              {district}
                            </span>
                            <ArrowRight
                              className="h-5 w-5 self-center text-primary-600"
                              aria-hidden="true"
                            />
                            {areas && (
                              <span className="col-span-2 text-sm leading-snug text-navy-700">
                                {areas}
                              </span>
                            )}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                {districtAreas.length > 0 && (
                  <BarangayFinder
                    districtAreas={districtAreas}
                    anchorFor={districtAnchor}
                  />
                )}
              </div>
              {committeeChairs.length > 0 && (
                <p className="py-4 border-t border-navy-200 text-base text-navy-800">
                  Looking for who handles a topic, such as health, housing or
                  trade?{' '}
                  <a href="#committees" className={footLink}>
                    See council committees
                  </a>
                </p>
              )}
            </div>
          </section>
        )}

        {/* 2. Citywide: the two offices every resident shares. */}
        {(mayor || viceMayor) && (
          <section aria-labelledby="citywide-heading" className="mt-10">
            <SheetBand id="citywide-heading" title="Mayor and Vice Mayor" />
            <div className="border-b border-navy-200">
              <ul className="grid grid-cols-1 md:grid-cols-2">
                {mayor && (
                  <li className="py-5">
                    <PersonRow
                      role={`Mayor of ${gov}`}
                      name={mayor}
                      photo={data.MAYOR_PHOTO}
                      phones={data.MAYOR_PHONES}
                    />
                  </li>
                )}
                {viceMayor && (
                  <li className="py-5 border-t border-navy-200 first:border-t-0 md:border-t-0 md:border-l md:first:border-l-0">
                    <PersonRow
                      role={`Vice Mayor of ${gov}`}
                      name={viceMayor}
                      photo={data.VICE_MAYOR_PHOTO}
                      phones={data.VICE_MAYOR_PHONES}
                    />
                  </li>
                )}
              </ul>
              {sectionMap['City Council'] && (
                <div className="py-4 border-t border-navy-200 [&_p]:mb-0 [&_p]:text-base">
                  <Prose
                    content={sectionMap['City Council']}
                    components={markdownComponents}
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {/* 3. One block per district: its member of Congress, then its
            councilors, so everything for one address sits together. */}
        {districts.map(district => {
          const rep = congressionalReps.find(r => r.district === district);
          const council = councilDistricts.find(c => c.district === district);
          const anchor = districtAnchor(district);

          return (
            <section
              key={district}
              id={anchor}
              aria-labelledby={`${anchor}-heading`}
              className="mt-10 scroll-mt-24"
            >
              <SheetBand id={`${anchor}-heading`} title={district} />
              <div className="border-b border-navy-200">
                {rep && (
                  <div className="py-5">
                    <PersonRow
                      role="Member of Congress, House of Representatives"
                      name={withHonorific(honorific, rep.name)}
                      photo={rep.photo}
                    />
                  </div>
                )}

                {council && council.members.length > 0 && (
                  <div className={rep ? 'border-t border-navy-200' : ''}>
                    <h3 className="pt-4 pb-1 text-lg font-bold text-navy-900">
                      City councilors
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8 pb-2">
                      {council.members.map((member, i) => (
                        <li
                          key={member.vacant ? `vacant-${i}` : member.name}
                          className={`border-b border-navy-200 py-3 leading-snug break-words ${
                            member.vacant
                              ? 'text-navy-600 italic'
                              : 'font-semibold text-navy-900'
                          }`}
                        >
                          {member.vacant ? (
                            'Vacant seat'
                          ) : (
                            <>
                              {withHonorific(honorific, member.name)}
                              <ChairsLine
                                chairs={member.chairs}
                                asOf={chairsAsOf}
                              />
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="py-3 border-t border-navy-200 text-sm">
                  <a href="#find-district" className={footLink}>
                    Choose another district
                  </a>
                </p>
              </div>
            </section>
          );
        })}

        {/* 4. Council members who hold their seat through another office.
            They serve the whole city, so they sit outside the districts. */}
        {exOfficioMembers.length > 0 && (
          <section aria-labelledby="ex-officio-heading" className="mt-10">
            <SheetBand
              id="ex-officio-heading"
              title="Also on the City Council"
            />
            <div className="border-b border-navy-200">
              <p className="pt-4 max-w-[65ch] text-base leading-relaxed text-navy-800">
                These members are not elected by district. They sit on the
                Council because of another role they hold.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-3 md:gap-x-8 pb-2">
                {exOfficioMembers.map(member => {
                  const since = formatLastUpdated(member.since);
                  return (
                    <li
                      key={member.name}
                      className="border-b border-navy-200 py-3 leading-snug break-words"
                    >
                      <span className="block font-semibold text-navy-900">
                        {withHonorific(honorific, member.name)}
                      </span>
                      <span className="block text-sm text-navy-700">
                        {member.role}
                      </span>
                      {since && (
                        <span className="slug mt-1 block text-navy-500">
                          Member since {since}
                        </span>
                      )}
                      <ChairsLine chairs={member.chairs} asOf={chairsAsOf} />
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {/* 5. Topic lookup: who leads the committee on health, housing,
            trade and so on. */}
        {committeeChairs.length > 0 && (
          <section
            id="committees"
            aria-labelledby="committees-heading"
            className="mt-10 scroll-mt-24"
          >
            <SheetBand
              id="committees-heading"
              title="Council committees"
              slug={committeesAsOf ? `List of ${committeesAsOf}` : undefined}
            />
            <div className="border-b border-navy-200">
              <p className="pt-4 max-w-[65ch] text-base leading-relaxed text-navy-800">
                The Council splits its work into committees by topic, each led
                by a council member. Look for your topic to see who leads it.
                {committeesAsOf &&
                  ` This is the official list of ${committeesAsOf}, the latest we could find.`}
                {committeesAsOf &&
                  (sectionMap['Committee changes']
                    ? ' A news report says some chairs have changed since; see the note below the list.'
                    : ' Some chairs may have changed since.')}
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 pb-2">
                {committeeChairs.map(c => (
                  <li
                    key={`${c.committee}|${c.chair}`}
                    className="border-b border-navy-200 py-3 leading-snug break-words"
                  >
                    <span className="block font-semibold text-navy-900">
                      {c.committee}
                    </span>
                    <span className="block text-sm text-navy-700">
                      {c.chair},{' '}
                      {c.districtAnchor ? (
                        <a
                          href={`#${c.districtAnchor}`}
                          className="text-primary-700 underline underline-offset-4 hover:text-primary-900"
                        >
                          {c.seat}
                        </a>
                      ) : (
                        c.seat
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              {/* Reported changes not yet on an official list (officials.md):
                  a <details> whose summary states the news, so it is seen
                  without opening. Show/Hide text swaps with the open state. */}
              {sectionMap['Committee changes'] && (
                <div className="py-4 border-t border-navy-200 [&_summary]:flex [&_summary]:min-h-12 [&_summary]:cursor-pointer [&_summary]:flex-wrap [&_summary]:items-center [&_summary]:gap-x-2 [&_summary]:text-navy-900 [&_.when-closed]:font-semibold [&_.when-closed]:text-primary-700 [&_.when-closed]:underline [&_.when-open]:hidden [&_.when-open]:font-semibold [&_.when-open]:text-primary-700 [&_.when-open]:underline [&_details[open]_.when-closed]:hidden [&_details[open]_.when-open]:inline [&_details[open]_summary]:mb-4">
                  <Prose
                    content={sectionMap['Committee changes']}
                    components={markdownComponents}
                  />
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { getTypographyTheme } from '../lib/typographyThemes';
import { type MarkdownContent } from '../lib/markdownLoader';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Phone } from 'lucide-react';
import SEO from '../components/SEO';
import { Banner } from '@bettergov/kapwa/banner';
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
    <span className="block text-sm font-normal text-gray-700">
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
      className={`${sizeClassName} rounded-full overflow-hidden flex items-center justify-center shrink-0 ${className}`}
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
        <span aria-hidden="true" className="font-semibold">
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
        className="bg-primary-50 text-primary-700 ring-2 ring-primary-100"
      />
      <div className="min-w-0">
        <p className="text-sm text-gray-700">{role}</p>
        <h3 className="text-lg font-bold text-gray-900 leading-snug text-balance break-words">
          {name}
        </h3>
        {phones.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm text-gray-700">
            {phones.map(line => (
              <li key={line.tel} className="flex items-start gap-1.5">
                <Phone
                  className="h-[1em] w-[1em] mt-[0.2em] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <a
                    href={`tel:${line.tel}`}
                    className="inline-block py-1 font-semibold tabular-nums text-primary-600 underline underline-offset-2 hover:text-primary-800"
                  >
                    {line.display}
                  </a>
                  {line.note && `, ${line.note}`}
                </span>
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

  return (
    <>
      <SEO
        title={markdownContent.title || documentSlug}
        description={
          markdownContent.description || `Government officials of ${gov}`
        }
        keywords="mayor, vice mayor, city council, sangguniang panlungsod, congress, legislative district, councilor, local government"
      />
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-8" items={breadcrumbs} />
        <Heading level={1}>{markdownContent.title || 'Officials'}</Heading>
        {sectionMap['Officials'] && (
          <Prose
            content={sectionMap['Officials']}
            components={markdownComponents}
          />
        )}
        {lastUpdated && (
          <p className="text-sm text-gray-700">Last updated: {lastUpdated}</p>
        )}

        {!hasOfficials && (
          <div role="alert" className="mt-8">
            <Banner
              type="error"
              title="The list of officials didn't load."
              description="Check your internet connection, then reload the page."
              icon
            />
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 min-h-12 rounded-lg bg-primary-600 px-6 font-bold text-white hover:bg-primary-700"
            >
              Reload the page
            </button>
          </div>
        )}

        {/* 1. Lead: the resident picks their district. */}
        {districts.length > 0 && (
          <section
            id="find-district"
            aria-labelledby="find-district-heading"
            className="mt-8 md:mt-10 rounded-lg border border-gray-200 bg-primary-50 p-4 md:p-6 scroll-mt-24"
          >
            <Heading level={2} size={4} className="mb-2">
              <span id="find-district-heading">Who represents you?</span>
            </Heading>
            <p className="max-w-[65ch] text-gray-700">
              {gov} has {districts.length} congressional districts. Pick yours
              to see its member of Congress and its city councilors.
            </p>
            <nav aria-label="Districts" className="mt-4">
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:gap-3">
                {districts.map(district => {
                  const areas = areasByDistrict.get(district);
                  return (
                    <li key={district}>
                      <a
                        href={`#${districtAnchor(district)}`}
                        className="group flex h-full min-h-14 flex-col justify-center rounded-md border border-primary-600 bg-white px-4 py-3 text-primary-700 transition-colors hover:bg-primary-600 hover:text-white"
                      >
                        <span className="text-lg font-bold leading-tight">
                          {district}
                        </span>
                        {areas && (
                          <span className="mt-0.5 text-sm leading-snug text-gray-700 group-hover:text-white">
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
            {committeeChairs.length > 0 && (
              <p className="mt-6 text-gray-700">
                Looking for who handles a topic, such as health, housing or
                trade?{' '}
                <a
                  href="#committees"
                  className="font-semibold text-primary-600 underline underline-offset-2 hover:text-primary-800"
                >
                  See council committees
                </a>
              </p>
            )}
          </section>
        )}

        {/* 2. Citywide: the two offices every resident shares. */}
        {(mayor || viceMayor) && (
          <section aria-labelledby="citywide-heading" className="mt-12">
            <Heading level={2} size={3}>
              <span id="citywide-heading">Mayor and Vice Mayor</span>
            </Heading>
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {mayor && (
                <li>
                  <PersonRow
                    role={`Mayor of ${gov}`}
                    name={mayor}
                    photo={data.MAYOR_PHOTO}
                    phones={data.MAYOR_PHONES}
                  />
                </li>
              )}
              {viceMayor && (
                <li>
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
              <div className="mt-6 max-w-[70ch] [&_p]:mb-0">
                <Prose
                  content={sectionMap['City Council']}
                  components={markdownComponents}
                />
              </div>
            )}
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
              className="mt-12 border-t border-gray-200 pt-8 scroll-mt-24"
            >
              <Heading level={2} size={3}>
                <span id={`${anchor}-heading`}>{district}</span>
              </Heading>

              {rep && (
                <div className="mb-8">
                  <PersonRow
                    role="Member of Congress, House of Representatives"
                    name={withHonorific(honorific, rep.name)}
                    photo={rep.photo}
                  />
                </div>
              )}

              {council && council.members.length > 0 && (
                <>
                  <Heading
                    level={3}
                    className="mb-3 text-lg md:text-lg lg:text-lg text-gray-900"
                  >
                    City councilors
                  </Heading>
                  <ul className="grid grid-cols-1 border-t border-gray-200 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
                    {council.members.map((member, i) => (
                      <li
                        key={member.vacant ? `vacant-${i}` : member.name}
                        className={`border-b border-gray-200 py-3 leading-snug break-words ${
                          member.vacant
                            ? 'text-gray-700 italic'
                            : 'font-semibold text-gray-900'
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
                </>
              )}

              <p className="mt-6 text-sm">
                <a
                  href="#find-district"
                  className="text-primary-600 underline underline-offset-2 hover:text-primary-800"
                >
                  Choose another district
                </a>
              </p>
            </section>
          );
        })}

        {/* 4. Council members who hold their seat through another office.
            They serve the whole city, so they sit outside the districts. */}
        {exOfficioMembers.length > 0 && (
          <section
            aria-labelledby="ex-officio-heading"
            className="mt-12 border-t border-gray-200 pt-8"
          >
            <Heading level={2} size={4} className="mb-2">
              <span id="ex-officio-heading">Also on the City Council</span>
            </Heading>
            <p className="mb-4 max-w-[65ch] text-gray-700">
              These members are not elected by district. They sit on the Council
              because of another role they hold.
            </p>
            <ul className="grid grid-cols-1 border-t border-gray-200 md:grid-cols-3 md:gap-x-8">
              {exOfficioMembers.map(member => {
                const since = formatLastUpdated(member.since);
                return (
                  <li
                    key={member.name}
                    className="border-b border-gray-200 py-3 leading-snug break-words"
                  >
                    <span className="block font-semibold text-gray-900">
                      {withHonorific(honorific, member.name)}
                    </span>
                    <span className="block text-sm text-gray-700">
                      {member.role}
                    </span>
                    {since && (
                      <span className="block text-sm text-gray-700">
                        Member since {since}
                      </span>
                    )}
                    <ChairsLine chairs={member.chairs} asOf={chairsAsOf} />
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* 5. Topic lookup: who leads the committee on health, housing,
            trade and so on. */}
        {committeeChairs.length > 0 && (
          <section
            id="committees"
            aria-labelledby="committees-heading"
            className="mt-12 border-t border-gray-200 pt-8 scroll-mt-24"
          >
            <Heading level={2} size={4} className="mb-2">
              <span id="committees-heading">Council committees</span>
            </Heading>
            <p className="mb-4 max-w-[65ch] text-gray-700">
              The Council splits its work into committees by topic, each led by
              a council member. Look for your topic to see who leads it.
              {committeesAsOf &&
                ` This is the official list of ${committeesAsOf}, the latest we could find.`}
              {committeesAsOf &&
                (sectionMap['Committee changes']
                  ? ' A news report says some chairs have changed since; see the note below the list.'
                  : ' Some chairs may have changed since.')}
            </p>
            <ul className="grid grid-cols-1 border-t border-gray-200 md:grid-cols-2 md:gap-x-8">
              {committeeChairs.map(c => (
                <li
                  key={`${c.committee}|${c.chair}`}
                  className="border-b border-gray-200 py-3 leading-snug break-words"
                >
                  <span className="block font-semibold text-gray-900">
                    {c.committee}
                  </span>
                  <span className="block text-sm text-gray-700">
                    {c.chair},{' '}
                    {c.districtAnchor ? (
                      <a
                        href={`#${c.districtAnchor}`}
                        className="text-primary-600 underline underline-offset-2 hover:text-primary-800"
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
              <div className="mt-6 max-w-[70ch] [&_summary]:flex [&_summary]:min-h-12 [&_summary]:cursor-pointer [&_summary]:flex-wrap [&_summary]:items-center [&_summary]:gap-x-2 [&_summary]:rounded-md [&_summary]:border [&_summary]:border-gray-200 [&_summary]:bg-gray-50 [&_summary]:px-4 [&_summary]:py-3 [&_summary]:text-gray-900 [&_.when-closed]:font-semibold [&_.when-closed]:text-primary-700 [&_.when-closed]:underline [&_.when-open]:hidden [&_.when-open]:font-semibold [&_.when-open]:text-primary-700 [&_.when-open]:underline [&_details[open]_.when-closed]:hidden [&_details[open]_.when-open]:inline [&_details[open]_summary]:mb-4">
                <Prose
                  content={sectionMap['Committee changes']}
                  components={markdownComponents}
                />
              </div>
            )}
          </section>
        )}
      </Section>
    </>
  );
}

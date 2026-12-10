import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SheetBand from '../components/ui/SheetBand';
import RuledList from '../components/ui/RuledList';
import SEO from '../components/SEO';
import GuideSummary from '../components/GuideSummary';
import ServiceList from '../components/ServiceList';
import IndependentGuideNote from '../components/IndependentGuideNote';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { getTypographyTheme } from '../lib/typographyThemes';
import { type MarkdownContent } from '../lib/markdownLoader';
import type { RehypePlugins } from '../lib/rehypePlugins';
import type { GuideSummaryData } from '../lib/guideSummary';
import {
  OFFICE_GROUPS,
  getAllServicePages,
  getOffice,
  getOffices,
  officeHref,
  type OfficeEntry,
  type ServicePage,
} from '../data/yamlLoader';

// Built once: new component types on every render would remount the
// whole Markdown tree (and reset each table's view) on any re-render.
const markdownComponents = createMarkdownComponents(
  getTypographyTheme('default')
);

interface OfficePageProps {
  markdownContent: MarkdownContent;
  breadcrumbs: { label: string; href: string }[];
  documentSlug: string;
  rehypePlugins?: RehypePlugins;
}

/** The office's companion JSON ({slug}.json). Every part is optional. */
interface OfficePageData {
  summary?: Partial<GuideSummaryData>;
  /** Service guides done at this office. */
  services?: { category: string; slug: string }[];
}

const linkClass =
  'font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2';

/**
 * The summary card: phone and head from the directory (index.yaml) first,
 * then the page's own facts (where, hours, email) from its JSON.
 */
function buildSummary(
  office: OfficeEntry,
  data: OfficePageData
): GuideSummaryData {
  const facts: GuideSummaryData['facts'] = [];
  if (office.phones?.length) {
    facts.push({ label: 'Phone', value: '', phones: office.phones });
  }
  if (office.phoneCaveat) {
    facts.push({ label: 'About the phone', value: office.phoneCaveat });
  }
  if (office.heads?.length) {
    facts.push({
      label: office.heads.length > 1 ? 'Heads' : 'Head',
      value: office.heads
        .map(head => `${head.name}, ${head.position}`)
        .join('; '),
    });
  }
  const ownFacts = data.summary?.facts;
  if (Array.isArray(ownFacts)) {
    facts.push(
      ...ownFacts.filter(
        fact =>
          typeof fact?.label === 'string' && typeof fact.value === 'string'
      )
    );
  } else if (ownFacts !== undefined && import.meta.env.DEV) {
    console.warn(`${office.slug}.json: summary.facts must be an array.`);
  }

  // The office's own City page is the fallback source.
  const source =
    data.summary?.source ??
    (office.officePage
      ? { label: `${office.name} on davaocity.gov.ph`, url: office.officePage }
      : undefined);

  return { facts, source, action: data.summary?.action };
}

/**
 * One City office: what it does, how to reach it, and the guides for what
 * residents come to do there. Rendered for /government/departments/:slug.
 */
export default function OfficePage({
  markdownContent,
  breadcrumbs,
  documentSlug,
  rehypePlugins = [],
}: OfficePageProps) {
  const office = getOffice(documentSlug);

  if (!office) {
    return (
      <div className="site-container py-6 md:py-10">
        <Breadcrumbs className="mb-4" items={breadcrumbs} />
        <section aria-labelledby="office-not-found" className="max-w-[52rem]">
          <SheetBand
            id="office-not-found"
            title="We couldn't find this office"
          />
          <div className="pb-2 text-base md:text-lg leading-relaxed text-navy-800">
            <p>
              This office is not in our directory. The link may be old, or the
              office may go by another name.
            </p>
            <p className="mt-3">
              <Link to="/government/departments" className={linkClass}>
                See all departments and offices
              </Link>
            </p>
          </div>
        </section>
      </div>
    );
  }

  // The office's directory group and the other offices in it, for the side
  // column.
  const group = OFFICE_GROUPS.find(g => g.id === office.group);
  const groupOffices = getOffices().pages.filter(
    other => other.group === office.group && other.slug !== office.slug
  );

  const data = (markdownContent.data ?? {}) as OfficePageData;
  const summary = buildSummary(office, data);

  const allServices = getAllServicePages();
  const services = (Array.isArray(data.services) ? data.services : [])
    .map(ref => {
      const page = allServices.find(
        p => p.categorySlug === ref?.category && p.slug === ref?.slug
      );
      if (!page && import.meta.env.DEV) {
        console.warn(
          `${office.slug}.json: no service page ${ref?.category}/${ref?.slug}.`
        );
      }
      return page;
    })
    .filter((page): page is ServicePage => Boolean(page?.hasGuide));

  // The Markdown without its title, split into the intro (before the first
  // section) and the body, so the summary sits between them.
  const withoutTitle = markdownContent.content.replace(/^#\s+.+\n+/m, '');
  const cut = withoutTitle.search(/^## /m);
  const intro = cut === -1 ? withoutTitle : withoutTitle.slice(0, cut);
  const body = cut === -1 ? '' : withoutTitle.slice(cut);

  // Only the Markdown gets the prose styles; the summary card and service
  // list keep their own (prose list bullets would otherwise land on rows).
  const md = (text: string) => (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={rehypePlugins}
        components={markdownComponents}
      >
        {text}
      </ReactMarkdown>
    </div>
  );

  const crumbs = breadcrumbs.map(crumb =>
    crumb.href === '/government/departments'
      ? { ...crumb, label: 'Departments and offices' }
      : crumb.href === `/government/departments/${office.slug}`
        ? { ...crumb, label: office.name }
        : crumb
  );

  return (
    <>
      <SEO
        title={office.name}
        description={
          markdownContent.description ??
          `${office.name}, Davao City: phone numbers and what you can do there.`
        }
        keywords={[office.name, office.acronym, ...(office.aliases ?? [])]
          .filter(Boolean)
          .join(', ')}
      />
      <div className="site-container py-6 md:py-10">
        <Breadcrumbs className="mb-4" items={crumbs} collapseOnPhone />
        {/* The guide layout: a 3px navy rule over the article and, from lg,
            a side column (25%, at least 18rem) with the other offices in the
            group. With no known group there is no side column, and the
            article takes the full width. */}
        <div
          className={`grid grid-cols-1 gap-x-12 gap-y-10 border-t-[3px] border-navy-900 pt-5 md:pt-6 ${
            group ? 'lg:grid-cols-[minmax(0,1fr)_minmax(18rem,25%)]' : ''
          }`}
        >
          <article className="min-w-0 max-w-[52rem] lg:max-w-none">
            <h1 className="mb-4 text-3xl md:text-5xl font-bold leading-[1.08] tracking-[-0.025em] text-balance text-navy-900">
              {office.name}
              {office.acronym && (
                <span className="font-normal text-navy-600">
                  {' '}
                  ({office.acronym})
                </span>
              )}
            </h1>
            {intro.trim() && md(intro)}

            {summary.facts.length > 0 && (
              <GuideSummary
                summary={summary}
                label="Office details"
                phoneLabel={office.name}
              />
            )}

            {services.length > 0 && (
              <section
                aria-labelledby="office-services-heading"
                className="my-8"
              >
                <SheetBand
                  id="office-services-heading"
                  title="Step-by-step guides for this office"
                  slug={`${services.length} ${services.length === 1 ? 'guide' : 'guides'}`}
                />
                <ServiceList pages={services} />
              </section>
            )}

            {body.trim() && md(body)}

            <IndependentGuideNote
              pageTitle={office.name}
              confirmWhat="office hours and contact details"
            />
          </article>

          {group && (
            <aside
              aria-labelledby="group-offices-title"
              className="lg:sticky lg:top-24 lg:self-start"
            >
              <SheetBand id="group-offices-title" title="More offices" dense />
              <p className="slug pb-1 text-navy-600">{group.heading}</p>
              {groupOffices.length > 0 && (
                <RuledList
                  dense
                  items={groupOffices.map(other => {
                    const href = officeHref(other);
                    // An office without its own page still has its row in
                    // the directory, with its phone numbers.
                    return {
                      key: other.slug,
                      title: other.name,
                      href:
                        href ?? `/government/departments#office-${other.slug}`,
                      slug: href ? undefined : 'In the directory',
                    };
                  })}
                />
              )}
              <p className="py-3 text-sm">
                <Link to="/government/departments" className={linkClass}>
                  All departments and offices
                </Link>
              </p>
            </aside>
          )}
        </div>
      </div>
    </>
  );
}

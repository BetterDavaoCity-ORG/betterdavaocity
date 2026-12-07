import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Link } from 'react-router-dom';
import { Banner } from '@bettergov/kapwa/banner';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import SEO from '../components/SEO';
import GuideSummary from '../components/GuideSummary';
import ServiceList from '../components/ServiceList';
import IndependentGuideNote from '../components/IndependentGuideNote';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { getTypographyTheme } from '../lib/typographyThemes';
import { type MarkdownContent } from '../lib/markdownLoader';
import type { GuideSummaryData } from '../lib/guideSummary';
import {
  getAllServicePages,
  getOffice,
  type OfficeEntry,
  type ServicePage,
} from '../data/yamlLoader';

interface OfficePageProps {
  markdownContent: MarkdownContent;
  breadcrumbs: { label: string; href: string }[];
  documentSlug: string;
}

/** The office's companion JSON ({slug}.json). Every part is optional. */
interface OfficePageData {
  summary?: Partial<GuideSummaryData>;
  /** Service guides done at this office. */
  services?: { category: string; slug: string }[];
}

const linkClass =
  'font-semibold text-primary-600 underline underline-offset-2 hover:text-primary-800';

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
}: OfficePageProps) {
  const office = getOffice(documentSlug);
  const markdownComponents = createMarkdownComponents(
    getTypographyTheme('default')
  );

  if (!office) {
    return (
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-6" items={breadcrumbs} />
        <Banner
          type="error"
          title="Office not found"
          description="This office is not in the directory."
          icon
        />
        <p className="mt-4 text-base text-gray-800">
          <Link to="/government/departments" className={linkClass}>
            See all departments and offices
          </Link>
        </p>
      </Section>
    );
  }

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
        rehypePlugins={[rehypeRaw]}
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
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-6" items={crumbs} />
        <article>
          <Heading level={1} size={2}>
            {office.name}
            {office.acronym && (
              <span className="font-normal text-gray-700">
                {' '}
                ({office.acronym})
              </span>
            )}
          </Heading>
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
              className="not-prose my-8 max-w-[72ch]"
            >
              <Heading level={2} size={4} className="mb-3">
                <span id="office-services-heading">
                  Step-by-step guides for this office
                </span>
              </Heading>
              <ServiceList pages={services} />
            </section>
          )}

          {body.trim() && md(body)}

          <IndependentGuideNote
            pageTitle={office.name}
            confirmWhat="office hours and contact details"
          />
        </article>
      </Section>
    </>
  );
}

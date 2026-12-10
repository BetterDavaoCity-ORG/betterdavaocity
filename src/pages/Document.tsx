import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import PageHeader from '../components/ui/PageHeader';
import SheetBand from '../components/ui/SheetBand';
import RuledList from '../components/ui/RuledList';
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ReactMarkdown, { type Options } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  loadMarkdownContent,
  type MarkdownContent,
} from '../lib/markdownLoader';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { stripCitySuffix } from '../lib/utils';
import { getTypographyTheme } from '../lib/typographyThemes';
import {
  serviceCategories,
  governmentCategories,
  getCategorySubcategories,
  getAllServicePages,
  isNestedCategory,
  type Subcategory,
  type CategoryIndex,
} from '../data/yamlLoader';
import SEO from '../components/SEO';
import GuideSummary from '../components/GuideSummary';
import { getGuideSummary } from '../lib/guideSummary';
import IndependentGuideNote from '../components/IndependentGuideNote';
import { threadClass } from '../lib/threads';
import OfficePage from './OfficePage';

// Maps document slugs to specialized page components.
// Add entries here when a document needs a dedicated layout beyond generic markdown.
const SPECIALIZED_PAGES: Record<
  string,
  React.ComponentType<{
    markdownContent: MarkdownContent;
    breadcrumbs: { label: string; href: string }[];
    documentSlug: string;
  }>
> = {};

// Maps government category slugs to the component that renders each of
// their documents, e.g. every office page under /government/departments.
const SPECIALIZED_CATEGORY_PAGES: Record<
  string,
  React.ComponentType<{
    markdownContent: MarkdownContent;
    breadcrumbs: { label: string; href: string }[];
    documentSlug: string;
  }>
> = {
  departments: OfficePage,
};

interface DocumentProps {
  theme?: string;
  categoryType?: 'service' | 'government';
}

export default function Document({
  theme: initialTheme = 'default',
  categoryType,
}: DocumentProps) {
  const { documentSlug, category } = useParams();
  const [markdownContent, setMarkdownContent] =
    useState<MarkdownContent | null>(null);
  const [nestedIndex, setNestedIndex] = useState<CategoryIndex | null>(null);
  const [loading, setLoading] = useState(true);
  // HTML inside Markdown needs rehype-raw, which brings a full HTML parser
  // (about 45KB gzipped). Only a few guides use HTML (lists inside table
  // cells), so the parser is fetched only for those.
  const [rehypePlugins, setRehypePlugins] = useState<Options['rehypePlugins']>(
    []
  );
  const [error, setError] = useState<string | null>(null);

  const markdownComponents = createMarkdownComponents(
    getTypographyTheme(initialTheme)
  );

  const [breadcrumbs, setBreadcrumbs] = useState([
    { label: 'Home', href: '/' },
  ]);

  useEffect(() => {
    if (!documentSlug || !category || !categoryType) {
      setError('No document specified');
      setLoading(false);
      return;
    }

    // A slower, older load must not overwrite the page navigated to since
    let cancelled = false;

    const loadContent = async () => {
      try {
        setLoading(true);
        setError(null);

        const isGovernment = categoryType === 'government';
        const categories = isGovernment
          ? governmentCategories.categories
          : serviceCategories.categories;
        const sectionLabel = isGovernment ? 'Government' : 'Services';
        const sectionHref = isGovernment ? '/government' : '/services';
        const categoryData = categories.find(c => c.slug === category);

        // If the slug maps to its own index, render it as a nested listing
        if (isNestedCategory(documentSlug)) {
          const index = await getCategorySubcategories(documentSlug);
          if (cancelled) return;
          setNestedIndex(index);
          setBreadcrumbs([
            { label: 'Home', href: '/' },
            { label: sectionLabel, href: sectionHref },
            {
              label: categoryData?.category ?? category,
              href: `${sectionHref}/${category}`,
            },
            {
              label: documentSlug,
              href: `${sectionHref}/${category}/${documentSlug}`,
            },
          ]);
          return;
        }

        const content = await loadMarkdownContent(
          documentSlug,
          category,
          categoryType
        );
        // Any tag, closing tag, comment or doctype. Matching too much only
        // costs a download; missing one shows raw HTML as text.
        let plugins: Options['rehypePlugins'] = [];
        if (/<(?:[a-z]|!|\/)/i.test(content.content)) {
          try {
            const { default: rehypeRaw } = await import('rehype-raw');
            plugins = [rehypeRaw];
          } catch {
            // Still show the guide's text if the HTML parser fails to load
          }
        }
        if (cancelled) return;
        setRehypePlugins(plugins);
        setMarkdownContent(content);

        setBreadcrumbs([
          { label: 'Home', href: '/' },
          { label: sectionLabel, href: sectionHref },
          {
            label: categoryData?.category ?? category,
            href: `${sectionHref}/${category}`,
          },
          {
            label: content.title
              ? stripCitySuffix(content.title)
              : documentSlug,
            href: `${sectionHref}/${category}/${documentSlug}`,
          },
        ]);
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : 'Failed to load document'
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadContent();
    return () => {
      cancelled = true;
    };
  }, [documentSlug, category, categoryType]);

  if (loading) {
    return (
      <Section className="py-6 md:py-10">
        <p className="slug text-navy-500" role="status">
          Loading the guide…
        </p>
      </Section>
    );
  }

  if (error) {
    return (
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-6" items={breadcrumbs} />
        <section aria-labelledby="not-found-title" className="max-w-[52rem]">
          <SheetBand id="not-found-title" title="We couldn't open this page" />
          <div className="pb-2 text-base md:text-lg leading-relaxed text-navy-800">
            <p>
              The page may have moved, or it hasn't been written yet. If you
              followed a link from this site, check your connection and reload.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              {categoryType === 'government' && category === 'departments' && (
                // An office without its own page is still in the directory,
                // with its phone numbers.
                <Link
                  to="/government/departments"
                  className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
                >
                  See all departments and offices
                </Link>
              )}
              {category && categoryType === 'service' && (
                <Link
                  to={`/services/${category}`}
                  className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
                >
                  Back to this topic
                </Link>
              )}
              <Link
                to={categoryType === 'government' ? '/government' : '/services'}
                className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
              >
                {categoryType === 'government'
                  ? 'All government pages'
                  : 'All services'}
              </Link>
            </p>
          </div>
        </section>
      </Section>
    );
  }

  if (nestedIndex) {
    const nestedPages: Subcategory[] = nestedIndex.pages;
    return (
      <>
        <SEO
          title={documentSlug}
          keywords={`${documentSlug}, government services, local government`}
        />
        <div className="site-container py-6 md:py-10">
          <PageHeader
            breadcrumbs={breadcrumbs}
            title={nestedIndex.title ?? documentSlug}
            lead={nestedIndex.description}
          />
          <SheetBand
            title="Pages"
            slug={`${nestedPages.length} ${nestedPages.length === 1 ? 'page' : 'pages'}`}
          />
          <RuledList
            headingLevel="h2"
            columns={nestedIndex.layout === 'grid' ? 2 : 1}
            items={nestedPages.map((page, i) => ({
              key: page.slug ?? String(i),
              title: page.name,
              description: page.description,
            }))}
          />
        </div>
      </>
    );
  }

  if (!markdownContent) {
    return null;
  }

  // Other guides in the same service topic, for the side column.
  const relatedTopic =
    categoryType === 'service'
      ? serviceCategories.categories.find(c => c.slug === category)
      : undefined;
  const related = relatedTopic
    ? getAllServicePages().filter(
        p => p.categorySlug === relatedTopic.slug && p.slug !== documentSlug
      )
    : [];
  // Without related guides there is no side column, so the article takes
  // the full width rather than leaving an empty quarter.
  const hasSide = related.length > 0;

  const SpecializedPage =
    SPECIALIZED_PAGES[documentSlug ?? ''] ??
    (categoryType === 'government'
      ? SPECIALIZED_CATEGORY_PAGES[category ?? '']
      : undefined);
  if (SpecializedPage) {
    return (
      <SpecializedPage
        markdownContent={markdownContent}
        breadcrumbs={breadcrumbs}
        documentSlug={documentSlug ?? ''}
      />
    );
  }

  return (
    <>
      <SEO
        title={markdownContent.title || documentSlug}
        description={
          markdownContent.description ||
          `Government service information for ${documentSlug}`
        }
        keywords={`${documentSlug}, government services, public services, local government`}
      />
      <div className="site-container py-6 md:py-10">
        <Breadcrumbs className="mb-4" items={breadcrumbs} collapseOnPhone />
        {/* From lg the side column takes a quarter of the width (at least
            18rem) and the article the rest; prose lines stay capped at 72ch
            by .markdown-content. Below lg the article caps at 52rem. */}
        <div
          className={`grid grid-cols-1 gap-x-12 gap-y-10 border-t-[3px] border-navy-900 pt-5 md:pt-6 ${
            hasSide ? 'lg:grid-cols-[minmax(0,1fr)_minmax(18rem,25%)]' : ''
          }`}
        >
          <article className="markdown-content min-w-0 max-w-[52rem] lg:max-w-none">
            {(() => {
              const summary = getGuideSummary(markdownContent.data);
              const md = (text: string) => (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={rehypePlugins}
                  components={markdownComponents}
                >
                  {text}
                </ReactMarkdown>
              );
              if (!summary) return md(markdownContent.content);
              // The summary sits under the title and intro, before the first
              // section, so the answer comes before the detail.
              const content = markdownContent.content;
              const cut = content.search(/\n(?:---\s*\n|## )/);
              return cut === -1 ? (
                <>
                  {md(content)}
                  <GuideSummary summary={summary} />
                </>
              ) : (
                <>
                  {md(content.slice(0, cut))}
                  <GuideSummary summary={summary} />
                  {md(content.slice(cut))}
                </>
              );
            })()}
            <IndependentGuideNote
              pageTitle={markdownContent.title ?? documentSlug ?? ''}
            />
          </article>
          {hasSide && relatedTopic && (
            <aside
              aria-labelledby="related-title"
              className="lg:sticky lg:top-24 lg:self-start"
            >
              <SheetBand id="related-title" title="More in this topic" dense />
              <p className="slug flex items-center gap-2 pb-1 text-navy-600">
                <span
                  className={`size-2.5 ${threadClass(relatedTopic.slug)}`}
                  aria-hidden="true"
                />
                {relatedTopic.category}
              </p>
              <RuledList
                dense
                items={related.map(page => ({
                  key: page.slug,
                  title: page.name,
                  href: page.hasGuide
                    ? `/services/${page.categorySlug}/${page.slug}`
                    : undefined,
                  status: 'Being written',
                }))}
              />
            </aside>
          )}
        </div>
      </div>
    </>
  );
}

import Section from '../components/ui/Section';
import { useParams } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import SheetBand from '../components/ui/SheetBand';
import RuledList, { type RuledItem } from '../components/ui/RuledList';
import {
  governmentCategories,
  getCategorySubcategories,
  type Subcategory,
  type CategoryIndex,
} from '../data/yamlLoader';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import GovernmentActivitySection from '../components/home/GovernmentActivitySection';
import SEO from '../components/SEO';
import { Banner } from '@bettergov/kapwa/banner';
import { lazy, Suspense, useState, useEffect } from 'react';
import {
  loadMarkdownContent,
  type MarkdownContent,
} from '../lib/markdownLoader';
import { loadRehypePlugins, type RehypePlugins } from '../lib/rehypePlugins';
import { REPO_URL } from '../data/repo';
import ExternalLink from '../components/ui/ExternalLink';

// The specialized pages render Markdown, so they load on their own and the
// Government listings never download the Markdown parser.
const loadOfficialsPage = () => import('./OfficialsPage');
const loadDepartmentsPage = () => import('./DepartmentsPage');
const OfficialsPage = lazy(loadOfficialsPage);
const DepartmentsPage = lazy(loadDepartmentsPage);

interface SpecializedCategoryConfig {
  Component: React.ComponentType<{
    markdownContent: MarkdownContent;
    breadcrumbs: { label: string; href: string }[];
    documentSlug: string;
    rehypePlugins?: RehypePlugins;
  }>;
  /** Starts downloading the component's code (the same import as lazy). */
  preload: () => Promise<unknown>;
  /**
   * The page's data is bundled and the Markdown only adds the title and
   * intro, so a failed load renders the page without them instead of an
   * error.
   */
  contentOptional?: boolean;
}

// Maps government category slugs to specialized page components, rendered
// directly at the category route instead of the generic sub-page listing.
const SPECIALIZED_CATEGORIES: Record<string, SpecializedCategoryConfig> = {
  officials: { Component: OfficialsPage, preload: loadOfficialsPage },
  departments: {
    Component: DepartmentsPage,
    preload: loadDepartmentsPage,
    contentOptional: true,
  },
};

const Government: React.FC = () => {
  const { category } = useParams();
  const [categoryIndex, setCategoryIndex] = useState<CategoryIndex>({
    layout: 'list',
    pages: [],
  });
  const [loading, setLoading] = useState(false);
  const subcategories: Subcategory[] = categoryIndex.pages;

  // Tagged with its category: one Government instance serves every
  // /government/:category route, so after a switch the old category's
  // content must not render for a frame under the new one.
  const [specialized, setSpecialized] = useState<{
    category: string;
    content: MarkdownContent;
    rehypePlugins: RehypePlugins;
  } | null>(null);
  // A failed load (often a dropped connection) must not leave the page on
  // "Loading..." forever; the resident gets a message and a reload button.
  // A full reload is used because some browsers cache a failed dynamic
  // import, so calling it again would keep failing without a network retry.
  const [failedCategory, setFailedCategory] = useState<string | null>(null);

  const getCategory = () => {
    return governmentCategories.categories.find(c => c.slug === category);
  };

  const categoryData = getCategory();

  const specializedConfig = category
    ? SPECIALIZED_CATEGORIES[category]
    : undefined;
  const SpecializedCategory = specializedConfig?.Component;
  const contentOptional = specializedConfig?.contentOptional ?? false;

  useEffect(() => {
    let cancelled = false;
    if (category && categoryData && SpecializedCategory) {
      // Fetch the page's code alongside its content rather than only after
      // the content arrives. A failure here is reported by lazy() later.
      SPECIALIZED_CATEGORIES[category]?.preload().catch(() => {});
      setLoading(true);
      setFailedCategory(null);
      loadMarkdownContent(category, category, 'government')
        .then(async content => {
          const rehypePlugins = await loadRehypePlugins(content.content);
          if (!cancelled) {
            setSpecialized({ category, content, rehypePlugins });
          }
        })
        .catch(error => {
          if (cancelled) return;
          console.error(error);
          if (contentOptional) {
            setSpecialized({
              category,
              content: { content: '' },
              rehypePlugins: [],
            });
          } else {
            setFailedCategory(category);
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    } else if (category && categoryData) {
      setLoading(true);
      setFailedCategory(null);
      getCategorySubcategories(category)
        .then(index => {
          if (!cancelled) setCategoryIndex(index);
        })
        .catch(error => {
          if (!cancelled) console.error(error);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }
    return () => {
      cancelled = true;
    };
  }, [category, categoryData, SpecializedCategory, contentOptional]);

  if (SpecializedCategory && categoryData) {
    if (failedCategory === category && !loading) {
      return (
        <Section className="py-6 md:py-10">
          <Breadcrumbs className="mb-8" />
          <Banner
            type="error"
            title={`Couldn't load ${categoryData.category}`}
            description="This page didn't finish loading. Check your internet connection, then reload the page."
            icon
          />
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 min-h-12 rounded-sm bg-primary-600 px-6 font-bold text-white hover:bg-primary-700"
          >
            Reload the page
          </button>
        </Section>
      );
    }

    const current =
      specialized && specialized.category === category ? specialized : null;
    const specializedContent = current?.content ?? null;

    const loadingView = (
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-8" />
        <p className="slug text-navy-500" role="status">
          Loading…
        </p>
      </Section>
    );

    if (loading || !specializedContent) return loadingView;

    return (
      <Suspense fallback={loadingView}>
        <SpecializedCategory
          markdownContent={specializedContent}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Government', href: '/government' },
            {
              label: specializedContent.title ?? categoryData.category,
              href: `/government/${category}`,
            },
          ]}
          documentSlug={category as string}
          rehypePlugins={current?.rehypePlugins}
        />
      </Suspense>
    );
  }

  if (!category) {
    return (
      <>
        <SEO
          title="Government"
          description={`Officials, departments, and public information from the ${import.meta.env.VITE_GOVERNMENT_NAME}, gathered by BetterDavaoCity with links to official sources.`}
          keywords="Davao City government, officials, departments, city council"
        />
        <GovernmentActivitySection
          headingLevel={1}
          title="Government"
          description={`Officials, departments, and public information from the ${import.meta.env.VITE_GOVERNMENT_NAME}.`}
        />
      </>
    );
  }
  if (!categoryData) {
    return (
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-8" />
        <Banner
          type="error"
          title="Category not found"
          description="The category you are looking for does not exist."
          icon
        />
      </Section>
    );
  }

  const listItems: RuledItem[] = subcategories.map(sub => ({
    key: sub.slug,
    title: sub.name,
    description: sub.description,
    href: `/government/${category}/${sub.slug}`,
  }));

  return (
    <>
      <SEO
        title={categoryData.category || category}
        description={categoryData.description}
        keywords={`${categoryData.category}, government services, public services, local government`}
      />
      <div className="site-container py-6 md:py-10">
        <PageHeader
          title={categoryData.category || category}
          lead={categoryData.description}
          meta={
            !loading && subcategories.length > 0 ? (
              <span>
                {subcategories.length}{' '}
                {subcategories.length === 1 ? 'page' : 'pages'}
              </span>
            ) : undefined
          }
        />

        {loading ? (
          <p className="slug text-navy-500" role="status">
            Loading pages…
          </p>
        ) : subcategories.length === 0 ? (
          <section aria-labelledby="empty-title">
            <SheetBand id="empty-title" title="Pages being written" />
            <p className="pb-2 text-base md:text-lg leading-relaxed text-navy-800">
              No pages in this section yet. Volunteers write each one from
              official sources.{' '}
              <ExternalLink
                href={`${REPO_URL}/blob/main/CONTENT-GUIDE.md`}
                className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
              >
                Help write one
              </ExternalLink>
              .
            </p>
          </section>
        ) : (
          <>
            <SheetBand
              title={categoryIndex.title ?? 'Pages in this section'}
              slug={`${subcategories.length} ${subcategories.length === 1 ? 'page' : 'pages'}`}
            />
            {categoryIndex.description && (
              <p className="pb-3 text-base text-navy-800 max-w-[65ch]">
                {categoryIndex.description}
              </p>
            )}
            <RuledList
              items={listItems}
              columns={categoryIndex.layout === 'grid' ? 2 : 1}
              headingLevel="h3"
            />
          </>
        )}
      </div>
    </>
  );
};

export default Government;

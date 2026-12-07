import { useMemo } from 'react';
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from 'react-router-dom';
import { Banner } from '@bettergov/kapwa/banner';
import Section from '../components/ui/Section';
import PageHeader from '../components/ui/PageHeader';
import SheetBand from '../components/ui/SheetBand';
import RuledList, { type RuledItem } from '../components/ui/RuledList';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ServicesSection from '../components/home/ServicesSection';
import SEO from '../components/SEO';
import {
  serviceCategories,
  getAllServicePages,
  type ServicePage,
} from '../data/yamlLoader';
import { searchResultsPath } from '../lib/search';
import { threadClass } from '../lib/threads';

/**
 * Services as ruled rows. A service whose guide is not written yet is listed
 * but not linked, so nobody lands on an empty page.
 */
function ServiceList({
  pages,
  showCategory = false,
}: {
  pages: ServicePage[];
  showCategory?: boolean;
}) {
  const items: RuledItem[] = pages.map(page => ({
    key: `${page.categorySlug}/${page.slug}`,
    title: page.name,
    description: page.description,
    href: page.hasGuide
      ? `/services/${page.categorySlug}/${page.slug}`
      : undefined,
    // Swatches tell topics apart, so they only appear when topics are mixed.
    swatch: showCategory
      ? page.hasGuide
        ? threadClass(page.categorySlug)
        : 'bg-navy-200'
      : undefined,
    slug: showCategory ? page.categoryName : undefined,
    status: 'Guide being written',
  }));
  return <RuledList items={items} />;
}

const Services: React.FC = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = (searchParams.get('q') ?? '').trim();
  const allPages = useMemo(() => getAllServicePages(), []);

  const categoryData = serviceCategories.categories.find(
    c => c.slug === category
  );

  // /services?q=… — results for the hero search's submit button.
  if (!category && query) {
    const q = query.toLowerCase();
    const matches = allPages.filter(p =>
      [p.name, p.description ?? '', p.categoryName].some(text =>
        text.toLowerCase().includes(q)
      )
    );
    return (
      <>
        <SEO title={`Search: ${query}`} />
        <div className="site-container py-6 md:py-10">
          <PageHeader
            breadcrumbs={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Search' },
            ]}
            title={<>Results for “{query}”</>}
          />
          <form
            role="search"
            onSubmit={e => {
              e.preventDefault();
              const path = searchResultsPath(
                new FormData(e.currentTarget).get('q')
              );
              if (path) navigate(path);
            }}
            className="flex max-w-xl mb-8 border border-navy-900 rounded-sm overflow-hidden"
          >
            <label htmlFor="search-again" className="sr-only">
              Search services
            </label>
            <input
              id="search-again"
              key={query}
              name="q"
              type="search"
              defaultValue={query}
              className="flex-1 min-w-0 h-12 px-4 text-base text-navy-900 bg-white focus:outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500"
            />
            <button
              type="submit"
              className="shrink-0 h-12 px-5 bg-navy-900 text-white font-bold hover:bg-navy-800"
            >
              Search
            </button>
          </form>
          {matches.length > 0 ? (
            <>
              <SheetBand
                title="Matching services"
                slug={`${matches.length} found`}
              />
              <ServiceList pages={matches} showCategory />
            </>
          ) : (
            <p className="text-base md:text-lg text-navy-800 max-w-[60ch]">
              No service matches that yet. Try a shorter word, such as “permit”
              or “senior”, or{' '}
              <Link
                to="/services"
                className="font-semibold text-primary-700 underline underline-offset-4"
              >
                browse all topics
              </Link>
              .
            </p>
          )}
        </div>
      </>
    );
  }

  if (!category) {
    return (
      <>
        <SEO
          title="Services"
          description={`Services offered by the ${import.meta.env.VITE_GOVERNMENT_NAME}, explained in plain language: permits, health, education, social welfare, and more.`}
          keywords="Davao City services, permits, health, education, social welfare"
        />
        <ServicesSection
          headingLevel={1}
          title="All services"
          description={`Services offered by the ${import.meta.env.VITE_GOVERNMENT_NAME}, explained in plain language. Pick a topic to see its guides.`}
        />
      </>
    );
  }

  if (!categoryData) {
    return (
      <Section className="py-6 md:py-10">
        <Breadcrumbs className="mb-6" />
        <Banner
          type="error"
          title="Topic not found"
          description="This topic does not exist. Go back to all services to find what you need."
          icon
        />
      </Section>
    );
  }

  const pages = allPages.filter(p => p.categorySlug === category);
  const written = pages.filter(p => p.hasGuide).length;

  return (
    <>
      <SEO
        title={categoryData.category}
        description={categoryData.description}
        keywords={`${categoryData.category}, Davao City, government services`}
      />
      <div className="site-container py-6 md:py-10">
        <PageHeader
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: categoryData.category },
          ]}
          title={categoryData.category}
          lead={categoryData.description}
          meta={
            <span>
              {written === pages.length
                ? `${pages.length} ${pages.length === 1 ? 'guide' : 'guides'}`
                : `${written} of ${pages.length} guides written`}
            </span>
          }
        />
        {pages.length > 0 ? (
          <>
            <SheetBand title="Guides in this topic" />
            <ServiceList pages={pages} />
          </>
        ) : (
          <p className="text-base text-navy-800">
            No services are listed for this topic yet.
          </p>
        )}
      </div>
    </>
  );
};

export default Services;

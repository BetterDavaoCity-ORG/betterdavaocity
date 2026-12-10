import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import PageHeader from '../ui/PageHeader';
import SheetBand from '../ui/SheetBand';
import { threadClass } from '../../lib/threads';
import { cn } from '../../lib/utils';
import { getAllServicePages, serviceCategories } from '../../data/yamlLoader';

/** Columns the closing tile spans at lg (3 columns), by topics % 3. */
const LG_FILL_SPAN = ['lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'];

/**
 * The topic index: a 3-column grid of thin-bordered topic cards, each with
 * its swatch, plain description, how many guides exist and "Explore". On the home page it is a
 * posted sheet; on /services it sits under the page's own h1.
 */
export default function ServicesSection({
  title = 'Browse by topic',
  description = 'Every city service, grouped the way residents look for them.',
  headingLevel = 2,
}: {
  title?: string;
  description?: string;
  headingLevel?: 1 | 2;
}) {
  const guideCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const page of getAllServicePages()) {
      if (page.hasGuide) {
        counts[page.categorySlug] = (counts[page.categorySlug] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  // Topics with guides come first, so a resident's first taps land on
  // something to read. Order within each group follows services.yaml.
  const categories = [...serviceCategories.categories].sort(
    (a, b) =>
      Number((guideCounts[b.slug] ?? 0) > 0) -
      Number((guideCounts[a.slug] ?? 0) > 0)
  );
  const total = Object.values(guideCounts).reduce((a, b) => a + b, 0);

  return (
    <section
      aria-labelledby="topics-title"
      className={cn(
        // On the home page the topic cards sit on a pale navy band, so the
        // page alternates white and tinted sections.
        headingLevel === 2 && 'mt-10 md:mt-14 py-10 md:py-14 bg-navy-50'
      )}
    >
      <div
        className={cn('site-container', headingLevel === 1 && 'py-6 md:py-10')}
      >
        {headingLevel === 1 ? (
          <>
            <PageHeader
              breadcrumbs={[
                { label: 'Home', href: '/' },
                { label: 'Services' },
              ]}
              title={<span id="topics-title">{title}</span>}
              lead={description}
            />
            <SheetBand
              level={2}
              title="Topics"
              slug={`${categories.length} topics · ${total} guides`}
            />
          </>
        ) : (
          <SheetBand
            id="topics-title"
            title={title}
            slug={`${categories.length} topics · ${total} guides`}
          />
        )}

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 pt-2">
          {categories.map(category => {
            const count = guideCounts[category.slug] ?? 0;
            return (
              <li key={category.slug}>
                <Link
                  to={`/services/${category.slug}`}
                  className="group flex h-full flex-col rounded-sm border border-navy-200 bg-white p-5 transition-colors hover:border-navy-900"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={cn(
                        'size-2.5 shrink-0',
                        threadClass(category.slug)
                      )}
                      aria-hidden="true"
                    />
                    <h3 className="min-w-0 break-words text-lg font-bold leading-snug text-navy-900 group-hover:text-primary-700">
                      {category.category}
                    </h3>
                  </div>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-navy-700">
                    {category.description}
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-3 border-t border-navy-100 pt-3">
                    <span
                      className={cn(
                        'slug',
                        count > 0 ? 'text-navy-700' : 'text-navy-500'
                      )}
                    >
                      {count > 0
                        ? `${count} ${count === 1 ? 'guide' : 'guides'}`
                        : 'Being written'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-primary-700 group-hover:underline underline-offset-4">
                      {count > 0 ? 'Explore' : 'See planned guides'}
                      <ArrowRight
                        className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
          {/* Fills the rest of the last row, whatever the number of topics,
              with a way out for residents whose topic isn't listed. */}
          <li
            className={cn(
              categories.length % 2 === 0 ? 'sm:col-span-2' : 'sm:col-span-1',
              LG_FILL_SPAN[categories.length % 3]
            )}
          >
            <div className="flex h-full flex-col justify-between gap-4 rounded-sm border border-navy-200 bg-primary-50 p-5">
              <div>
                <h3 className="text-lg font-bold leading-snug text-navy-900">
                  Can't find your topic?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-700">
                  {headingLevel === 2 ? (
                    "Browse every guide, or call the city if it's urgent."
                  ) : (
                    <>
                      {/* Below lg the header search lives in the menu. */}
                      <span className="lg:hidden">Open Menu to search</span>
                      <span className="hidden lg:inline">
                        Use the search at the top of the page
                      </span>
                      , or call the city if it's urgent.
                    </>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                {headingLevel === 2 && (
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 min-h-11 font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
                  >
                    All services and guides
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                <Link
                  to="/hotlines"
                  className="inline-flex items-center gap-2 min-h-11 font-semibold text-hotline-deep underline-offset-4 hover:underline"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call a hotline
                </Link>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Heading } from '../ui/Heading';
import SheetBand from '../ui/SheetBand';
import { threadClass } from '../../lib/threads';
import { cn } from '../../lib/utils';
import { getAllServicePages, serviceCategories } from '../../data/yamlLoader';

/**
 * The topic index: a ruled list of every service topic with its swatch,
 * plain description and how many guides exist. On the home page it is a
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

  const categories = serviceCategories.categories;
  const total = Object.values(guideCounts).reduce((a, b) => a + b, 0);

  return (
    <section
      aria-labelledby="topics-title"
      className={cn(
        'site-container',
        headingLevel === 1 ? 'py-8 md:py-12' : 'pt-10 md:pt-14'
      )}
    >
      {headingLevel === 1 ? (
        <>
          <Heading level={1} className="mb-2 text-navy-900" size={2}>
            <span id="topics-title">{title}</span>
          </Heading>
          <p className="text-base md:text-lg text-navy-700 mb-6 max-w-[60ch]">
            {description}
          </p>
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

      <ul className="grid grid-cols-1 md:grid-cols-2 border-x border-b border-navy-900 md:[&>li:nth-child(even)]:border-l">
        {categories.map(category => {
          const count = guideCounts[category.slug] ?? 0;
          return (
            <li
              key={category.slug}
              className="border-t border-navy-200 first:border-t-0 md:[&:nth-child(2)]:border-t-0"
            >
              <Link
                to={`/services/${category.slug}`}
                className="group grid grid-cols-[0.625rem_minmax(0,1fr)_auto] items-baseline gap-x-3.5 gap-y-1 h-full px-4 sm:px-5 py-4 hover:bg-primary-50"
              >
                <span
                  className={cn('size-2.5', threadClass(category.slug))}
                  aria-hidden="true"
                />
                <h3 className="min-w-0 break-words text-lg font-bold leading-snug text-navy-900 group-hover:text-primary-700 group-hover:underline underline-offset-4">
                  {category.category}
                </h3>
                <span
                  className={cn(
                    'slug',
                    count > 0 ? 'text-primary-700' : 'text-navy-500'
                  )}
                >
                  {count > 0
                    ? `${count} ${count === 1 ? 'guide' : 'guides'}`
                    : 'Being written'}
                </span>
                <span className="col-start-2 col-span-2 text-sm leading-relaxed text-navy-700">
                  {category.description}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {headingLevel === 2 && (
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 min-h-11 mt-2 font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900"
        >
          All services and guides
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}

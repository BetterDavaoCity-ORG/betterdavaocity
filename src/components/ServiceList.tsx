import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { type ServicePage } from '../data/yamlLoader';
import { threadClass } from '../lib/threads';
import { cn } from '../lib/utils';

/**
 * One row per service, always the same anatomy: thread, title, description,
 * chevron. A service whose guide is not written yet is listed but not
 * linked, so nobody lands on an empty page.
 */
export default function ServiceList({
  pages,
  showCategory = false,
}: {
  pages: ServicePage[];
  showCategory?: boolean;
}) {
  return (
    <ul className="bg-white border border-gray-200 rounded-lg">
      {pages.map(page => {
        const inner = (
          <>
            <span
              className={cn(
                'mt-1 w-1.5 h-7 rounded-full shrink-0',
                page.hasGuide ? threadClass(page.categorySlug) : 'bg-gray-300'
              )}
              aria-hidden="true"
            />
            <span className="flex-1 min-w-0">
              <span
                className={cn(
                  'block font-semibold text-base leading-snug text-balance',
                  page.hasGuide
                    ? 'text-gray-900 group-hover:text-primary-700'
                    : 'text-gray-700'
                )}
              >
                {page.name}
              </span>
              {page.description && (
                <span className="block mt-1 text-sm leading-relaxed text-gray-700">
                  {page.description}
                </span>
              )}
              {(showCategory || !page.hasGuide) && (
                <span className="flex flex-wrap gap-2 mt-2">
                  {showCategory && (
                    <span className="text-xs font-semibold rounded-sm bg-gray-100 text-gray-800 px-2 py-0.5">
                      {page.categoryName}
                    </span>
                  )}
                  {!page.hasGuide && (
                    <span className="text-xs font-semibold rounded-sm border border-dashed border-gray-400 text-gray-700 px-2 py-0.5">
                      Guide being written
                    </span>
                  )}
                </span>
              )}
            </span>
            {page.hasGuide && (
              <ChevronRight
                className="mt-1 h-5 w-5 shrink-0 text-primary-500"
                aria-hidden="true"
              />
            )}
          </>
        );
        const cls = 'flex items-start gap-3.5 px-4 sm:px-5 py-4';
        return (
          <li
            key={`${page.categorySlug}/${page.slug}`}
            className="border-t border-gray-100 first:border-t-0"
          >
            {page.hasGuide ? (
              <Link
                to={`/services/${page.categorySlug}/${page.slug}`}
                className={cn(cls, 'group hover:bg-primary-50')}
              >
                {inner}
              </Link>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface RuledItem {
  key: string;
  title: string;
  description?: string;
  /** Internal route. An item without one is listed but not linked. */
  href?: string;
  /** Topic swatch class (from threadClass); data only. */
  swatch?: string;
  /** Measured mono line under the description, e.g. the topic name. */
  slug?: string;
  /** Mono status at the right, e.g. "Guide being written". */
  status?: string;
}

/**
 * Rows inside a posted sheet: optional swatch, title, description and mono
 * lines, ruled by 1px lines. Linked rows end in an arrow; unlinked rows
 * carry their status instead. `columns={2}` splits rows into two columns
 * from md up, like the topic index.
 */
export default function RuledList({
  items,
  columns = 1,
  headingLevel = 'h3',
}: {
  items: RuledItem[];
  columns?: 1 | 2;
  headingLevel?: 'h2' | 'h3';
}) {
  const Title = headingLevel;
  const hasSwatch = items.some(i => i.swatch);
  // Description and slug lines start under the title.
  const under = hasSwatch ? 'col-start-2 col-span-2' : 'col-span-2';

  return (
    <ul
      className={cn(
        'grid grid-cols-1 border-x border-b border-navy-900 bg-white',
        columns === 2 && 'md:grid-cols-2 md:[&>li:nth-child(even)]:border-l'
      )}
    >
      {items.map(item => {
        const inner = (
          <>
            {hasSwatch && (
              <span
                className={cn('size-2.5', item.swatch ?? 'bg-navy-200')}
                aria-hidden="true"
              />
            )}
            <Title
              className={cn(
                'min-w-0 break-words text-lg font-bold leading-snug text-balance',
                item.href
                  ? 'text-navy-900 group-hover:text-primary-700 group-hover:underline underline-offset-4'
                  : 'text-navy-600'
              )}
            >
              {item.title}
            </Title>
            {item.href ? (
              <ArrowRight
                className="h-5 w-5 self-center text-primary-600 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            ) : (
              <span className="slug text-navy-500 text-right">
                {item.status}
              </span>
            )}
            {item.description && (
              <span
                className={cn(
                  under,
                  'text-sm leading-relaxed text-navy-700 max-w-[68ch]'
                )}
              >
                {item.description}
              </span>
            )}
            {item.slug && (
              <span className={cn(under, 'slug text-navy-500')}>
                {item.slug}
              </span>
            )}
          </>
        );
        const cls = cn(
          'grid content-start items-baseline gap-x-3.5 gap-y-1 h-full px-4 sm:px-5 py-4',
          hasSwatch
            ? 'grid-cols-[0.625rem_minmax(0,1fr)_auto]'
            : 'grid-cols-[minmax(0,1fr)_auto]'
        );
        return (
          <li
            key={item.key}
            className={cn(
              'border-t border-navy-200 first:border-t-0',
              columns === 2 && 'md:[&:nth-child(2)]:border-t-0'
            )}
          >
            {item.href ? (
              <Link
                to={item.href}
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

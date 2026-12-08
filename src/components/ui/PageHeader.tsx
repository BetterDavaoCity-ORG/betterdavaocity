import Breadcrumbs from './Breadcrumbs';
import { cn } from '../../lib/utils';

/**
 * The head of an inner page: breadcrumbs, then the page's h1, an optional
 * lead and an optional measured mono line.
 *
 * - `blue` (default): a full-bleed royal-blue band, for pages people browse
 *   (listings, topics, Officials).
 * - `plain`: white under a 3px navy rule, for pages where another colour
 *   field must stay the focus (Hotlines, whose red 911 block comes next), and
 *   for History.
 */
export default function PageHeader({
  title,
  lead,
  meta,
  breadcrumbs,
  tone = 'blue',
  className,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  meta?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  tone?: 'blue' | 'plain';
  className?: string;
}) {
  const blue = tone === 'blue';
  return (
    <header className={cn('mb-8 md:mb-10', className)}>
      <Breadcrumbs className="mb-4" items={breadcrumbs} />
      {/* The blue band is painted out to both screen edges by a border
          image with a 100vmax outset. Outset paint never widens the page (no
          sideways scroll), and unlike a clipped box-shadow it leaves no
          anti-aliased hairline under the band. In forced colours the image is
          dropped so the system colours apply. */}
      <div
        data-dark-surface={blue || undefined}
        className={
          blue
            ? 'bg-primary-600 text-white py-8 md:py-12 [border-image:conic-gradient(var(--color-primary-600)_0_0)_fill_0//0_100vmax] forced-colors:[border-image-source:none]'
            : 'border-t-[3px] border-navy-900 pt-5 md:pt-6'
        }
      >
        <h1
          className={cn(
            'text-3xl leading-[1.1] md:text-5xl font-bold tracking-[-0.025em] text-balance max-w-[22ch]',
            blue ? 'text-white' : 'text-navy-900'
          )}
        >
          {title}
        </h1>
        {lead && (
          <p
            className={cn(
              'mt-3 md:mt-4 text-base md:text-lg leading-relaxed max-w-[62ch]',
              blue ? 'text-primary-50' : 'text-navy-700'
            )}
          >
            {lead}
          </p>
        )}
        {meta && (
          <p
            className={cn(
              'slug mt-5 flex flex-wrap items-center gap-x-4 gap-y-1',
              blue ? 'text-primary-100' : 'text-navy-500'
            )}
          >
            {meta}
          </p>
        )}
      </div>
    </header>
  );
}

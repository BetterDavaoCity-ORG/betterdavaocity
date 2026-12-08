import Breadcrumbs from './Breadcrumbs';
import { cn } from '../../lib/utils';

/**
 * The head of an inner page: breadcrumbs, then a full-bleed royal-blue band holding
 * the page's h1, an optional lead and an optional measured mono line.
 */
export default function PageHeader({
  title,
  lead,
  meta,
  breadcrumbs,
  className,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  meta?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <header className={cn('mb-8 md:mb-10', className)}>
      <Breadcrumbs className="mb-4" items={breadcrumbs} />
      {/* A full-bleed royal-blue band. The box-shadow paints the blue out to
          both screen edges without widening the page (no sideways scroll),
          and the text stays aligned with the container. */}
      <div
        data-dark-surface
        className="bg-primary-600 text-white py-8 md:py-12 shadow-[0_0_0_100vmax_var(--color-primary-600)] [clip-path:inset(0_-100vmax)]"
      >
        <h1 className="text-3xl leading-[1.1] md:text-5xl font-bold tracking-[-0.025em] text-white text-balance max-w-[22ch]">
          {title}
        </h1>
        {lead && (
          <p className="mt-3 md:mt-4 text-base md:text-lg leading-relaxed text-primary-50 max-w-[62ch]">
            {lead}
          </p>
        )}
        {meta && (
          <p className="slug mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-primary-100">
            {meta}
          </p>
        )}
      </div>
    </header>
  );
}

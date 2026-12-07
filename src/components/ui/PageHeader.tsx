import Breadcrumbs from './Breadcrumbs';
import { cn } from '../../lib/utils';

/**
 * The head of an inner page: breadcrumbs, a 3px navy rule, the page's h1,
 * an optional lead and an optional measured mono line (counts, dates).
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
      <div className="border-t-[3px] border-navy-900 pt-5 md:pt-6">
        <h1 className="text-3xl leading-[1.1] md:text-5xl font-extrabold tracking-[-0.025em] text-navy-900 text-balance max-w-[22ch]">
          {title}
        </h1>
        {lead && (
          <p className="mt-3 md:mt-4 text-base md:text-lg leading-relaxed text-navy-700 max-w-[62ch]">
            {lead}
          </p>
        )}
        {meta && (
          <p className="slug mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-navy-500">
            {meta}
          </p>
        )}
      </div>
    </header>
  );
}

import { cn } from '../../lib/utils';

/**
 * The head of an open section: a 3px navy rule over the section's own
 * heading (never a label above it) and, optionally, one measured slug such
 * as a guide count.
 */
export default function SheetBand({
  title,
  level = 2,
  id,
  slug,
  dense = false,
  className,
}: {
  title: React.ReactNode;
  level?: 2 | 3;
  id?: string;
  slug?: React.ReactNode;
  /** A smaller heading, for a side column. */
  dense?: boolean;
  className?: string;
}) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <div className={cn('sheet-band', className)}>
      <H
        id={id}
        className={cn(
          'min-w-0 break-words font-bold leading-tight tracking-[-0.015em] text-navy-900',
          dense ? 'text-lg' : 'text-xl md:text-2xl'
        )}
      >
        {title}
      </H>
      {slug != null && (
        <span className="slug min-w-0 break-words text-navy-500">{slug}</span>
      )}
    </div>
  );
}

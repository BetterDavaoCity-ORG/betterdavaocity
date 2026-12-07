import { cn } from '../../lib/utils';

/**
 * The navy strip that opens a posted sheet. It holds the section's own
 * heading (never a label above it) and, optionally, one measured slug such
 * as a guide count.
 */
export default function SheetBand({
  title,
  level = 2,
  id,
  slug,
  className,
}: {
  title: React.ReactNode;
  level?: 2 | 3;
  id?: string;
  slug?: React.ReactNode;
  className?: string;
}) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <div className={cn('sheet-band', className)}>
      <H
        id={id}
        className="min-w-0 break-words text-base md:text-lg font-bold leading-snug"
      >
        {title}
      </H>
      {slug != null && (
        <span className="slug min-w-0 break-words text-navy-200">{slug}</span>
      )}
    </div>
  );
}

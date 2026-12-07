import SheetBand from '../ui/SheetBand';
import { glance } from '../../data/yamlLoader';
import { cn } from '../../lib/utils';

/**
 * City figures as a ruled data row. Only figures checked against an
 * official source appear; the sources themselves live in glance.yaml and
 * docs/data-sources.md.
 */
export default function AtAGlanceSection() {
  const figures = (glance.figures ?? []).filter(f => f.verified);
  if (figures.length === 0) return null;

  return (
    <section
      aria-labelledby="glance-title"
      className="site-container pt-10 md:pt-14"
    >
      <SheetBand id="glance-title" title="Davao at a glance" />
      <dl className="grid grid-cols-2 lg:grid-cols-4 border-x border-b border-navy-900">
        {figures.map((f, i) => (
          <div
            key={f.label}
            className={cn(
              'flex min-w-0 flex-col gap-1 px-3 py-4 sm:px-4 lg:px-5 lg:py-5 border-navy-200 break-words',
              // Two columns on phones, one row from lg up.
              i % 2 === 1 && 'border-l',
              i >= 2 && 'border-t lg:border-t-0',
              i > 0 && 'lg:border-l'
            )}
          >
            <dt className="order-2 text-base font-semibold text-navy-900">
              {f.label}
            </dt>
            <dd className="order-1 text-2xl lg:text-3xl font-bold tracking-[-0.01em] text-navy-900 tabular-nums leading-none">
              {f.value}
              {f.unit && (
                <span className="ml-0.5 text-base font-bold">{f.unit}</span>
              )}
            </dd>
            {f.note && (
              <dd className="order-3 text-sm leading-snug text-navy-600">
                {f.note}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </section>
  );
}

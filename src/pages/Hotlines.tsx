import { Phone } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/ui/PageHeader';
import SheetBand from '../components/ui/SheetBand';
import { HOTLINE_CATEGORIES, type Hotline } from '../data/hotlines';

const featuredHotline: Hotline | undefined = HOTLINE_CATEGORIES.flatMap(
  c => c.hotlines
).find(h => h.featured);

const featuredTels = new Set(featuredHotline?.numbers.map(n => n.tel) ?? []);

// The featured number already has its own sheet at the top, so a category
// row that only repeats it is left out instead of listing 911 twice.
const categories = HOTLINE_CATEGORIES.map(c => ({
  ...c,
  hotlines: c.hotlines.filter(
    h => !h.featured && !h.numbers.every(n => featuredTels.has(n.tel))
  ),
})).filter(c => c.hotlines.length > 0);

const Hotlines: React.FC = () => {
  return (
    <>
      <SEO
        title="Emergency Hotlines"
        description="Official emergency and government hotlines for Davao City. Find contact numbers for police, fire, health, and other city services."
        keywords="Davao City hotlines, emergency numbers, police, fire, health, government contacts"
      />
      <div className="site-container py-6 md:py-10">
        <PageHeader
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Hotlines' }]}
          title="Emergency hotlines"
          tone="plain"
          lead="Official numbers for Davao City emergency services and city offices. Tap a number to call it, or save the ones you need."
        />

        {featuredHotline && (
          <div className="mb-10 md:mb-12">
            {/* The default blue ring, drawn outside the red box on the white
                page, stays visible; a white ring there would not. */}
            <a
              href={`tel:${featuredHotline.numbers[0].tel}`}
              className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 rounded-sm bg-hotline px-5 py-5 md:px-8 md:py-6 text-white transition-colors hover:bg-hotline-deep press"
            >
              <span className="min-w-0">
                <span className="block text-lg md:text-xl font-bold leading-snug">
                  {featuredHotline.label}
                </span>
                {featuredHotline.description && (
                  <span className="mt-1 block text-base leading-relaxed text-white">
                    {featuredHotline.description}
                  </span>
                )}
              </span>
              <span className="flex items-center gap-3 md:gap-4">
                <Phone
                  className="h-7 w-7 md:h-9 md:w-9 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-5xl md:text-6xl font-extrabold leading-none tracking-[-0.025em] tabular-nums">
                  {featuredHotline.numbers[0].number}
                </span>
              </span>
            </a>
          </div>
        )}

        <div className="space-y-10">
          {categories.map(({ category, hotlines }) => {
            const headingId = `hotlines-${category
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')}`;
            return (
              <section key={category} aria-labelledby={headingId}>
                <SheetBand id={headingId} title={category} />
                <ul className="border-b border-navy-200">
                  {hotlines.map(h => (
                    <li
                      key={h.label}
                      className="grid grid-cols-1 md:grid-cols-[18rem_minmax(0,1fr)] gap-x-8 gap-y-2 py-4 border-t border-navy-200 first:border-t-0"
                    >
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold leading-snug text-navy-900 break-words">
                          {h.label}
                        </h3>
                        {h.description && (
                          <p className="mt-1 text-sm leading-relaxed text-navy-700 max-w-[62ch]">
                            {h.description}
                          </p>
                        )}
                      </div>
                      <ul className="flex flex-wrap gap-x-7 md:-mt-2.5">
                        {h.numbers.map(n => (
                          <li key={n.tel}>
                            <a
                              href={`tel:${n.tel}`}
                              className="group inline-flex min-h-11 items-center gap-2 font-mono text-base md:text-lg font-medium tabular-nums text-navy-900 underline-offset-4 hover:text-primary-700 hover:underline"
                            >
                              <Phone
                                className="h-4 w-4 shrink-0 text-hotline"
                                aria-hidden="true"
                              />
                              <span className="underline decoration-navy-200 underline-offset-4 group-hover:decoration-primary-700">
                                {n.number}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Hotlines;

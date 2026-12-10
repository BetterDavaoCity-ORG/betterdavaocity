import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ServiceSearch } from './ServiceSearch';
import {
  getAllServicePages,
  hasServiceGuide,
  serviceCategories,
} from '../../data/yamlLoader';
import { preloadGuideProps } from '../../lib/preloadGuide';

/**
 * Greetings in the languages of the people who call Davao home.
 * Native speakers should confirm wording before adding more; Lumad-language
 * greetings are welcome once verified.
 */
const GREETINGS = [
  { text: 'Maayong adlaw', lang: 'Bisaya', code: 'ceb' },
  { text: 'Magandang araw', lang: 'Tagalog', code: 'tl' },
  { text: 'Naimbag nga aldaw', lang: 'Ilocano', code: 'ilo' },
  { text: 'Assalamu alaikum', lang: 'Arabic', code: 'ar' },
];

/** A service guide, kept only while its Markdown exists (like TaskHub). */
const guide = (label: string, category: string, slug: string) =>
  hasServiceGuide(category, slug)
    ? [{ label, href: `/services/${category}/${slug}` }]
    : [];

/** The pages residents reach for most, one tap from the hero. */
const QUICK_LINKS = [
  ...guide(
    'Business permit',
    'business',
    'apply-for-barangay-clearance-and-mayors-business-permits'
  ),
  ...guide(
    'Senior, PWD and solo parent aid',
    'social-welfare',
    'apply-for-senior-citizen-solo-parent-or-pwd-assistance'
  ),
  ...guide(
    'Garbage schedule',
    'garbage-waste-disposal',
    'check-garbage-collection-schedules-and-request-pickup'
  ),
  { label: 'Your officials', href: '/government/officials' },
  { label: 'Hotlines', href: '/hotlines' },
];

/** The lead sheet: the page's question, its search and what the guide holds. */
export default function Hero() {
  const { topics, guides } = useMemo(
    () => ({
      topics: serviceCategories.categories.length,
      guides: getAllServicePages().filter(p => p.hasGuide).length,
    }),
    []
  );

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex flex-col text-navy-900 lg:self-stretch"
    >
      <div className="flex-1 pb-8 lg:pt-2">
        <h1
          id="hero-title"
          className="text-[2.5rem] leading-[1.05] md:text-5xl font-bold tracking-[-0.025em] text-balance max-w-[11ch] lg:max-w-[14ch]"
        >
          What do you need to do today?
        </h1>
        <p className="mt-4 md:mt-5 text-base md:text-lg leading-relaxed text-navy-700 max-w-[46ch]">
          Lumad, Visayan, Tagalog, Ilocano, Muslim and many more call Davao
          home. This portal is for all of us: city services in plain language,
          linked to the official source.
        </p>
        {/* A thin rule divides the greetings. The list is pulled left by one
            gap plus the rule's width and clipped, so the rule before the
            first greeting on each line is hidden, even when it wraps. */}
        <div className="mt-3 overflow-hidden">
          <ul
            className="flex flex-wrap gap-y-1 -ml-[calc(0.75rem+1px)] text-sm text-navy-600"
            aria-label="Greetings in Davao's languages"
          >
            {GREETINGS.map(g => (
              <li key={g.code} className="border-l border-navy-300 px-3">
                <span lang={g.code} className="font-semibold text-navy-900">
                  {g.text}
                </span>
                <span className="sr-only"> ({g.lang})</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-7">
          <ServiceSearch />
        </div>
        <nav aria-label="Popular pages" className="mt-4">
          <ul className="flex flex-wrap gap-2">
            {QUICK_LINKS.map(link => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  {...preloadGuideProps(link.href)}
                  className="inline-flex items-center min-h-10 px-4 rounded-full border border-primary-300 bg-white text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-600 hover:border-primary-600 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="slug flex flex-wrap gap-x-4 gap-y-1 pt-3 border-t border-navy-200 text-navy-500">
        <span>{topics} topics</span>
        <span>{guides} guides</span>
        <span>Independent portal · Not the City Government</span>
      </p>
    </section>
  );
}

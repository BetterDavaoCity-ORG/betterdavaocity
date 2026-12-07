import { useMemo } from 'react';
import { ServiceSearch } from './ServiceSearch';
import { getAllServicePages, serviceCategories } from '../../data/yamlLoader';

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
      className="flex flex-col bg-primary-600 text-white -mx-5 sm:mx-0"
      data-dark-surface
    >
      <div className="flex-1 px-5 sm:px-8 lg:px-10 pt-7 pb-8 md:pt-10 md:pb-10">
        <h1
          id="hero-title"
          className="text-[2.5rem] leading-[1.02] md:text-6xl lg:text-[4rem] font-extrabold tracking-[-0.03em] text-balance max-w-[11ch] lg:max-w-[14ch]"
        >
          What do you need to do today?
        </h1>
        <p className="mt-4 md:mt-5 text-base md:text-lg leading-relaxed text-primary-50 max-w-[46ch]">
          Lumad, Visayan, Tagalog, Ilocano, Muslim and many more call Davao
          home. This guide is for all of us: city services in plain language,
          linked to the official source.
        </p>
        <ul
          className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-primary-100"
          aria-label="Greetings in Davao's languages"
        >
          {GREETINGS.map(g => (
            <li key={g.code}>
              <span lang={g.code} className="font-semibold text-white">
                {g.text}
              </span>
              <span className="sr-only"> ({g.lang})</span>
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <ServiceSearch />
        </div>
      </div>
      <p className="slug flex flex-wrap gap-x-4 gap-y-1 px-5 sm:px-8 lg:px-10 py-3 border-t border-primary-400/60 text-primary-50">
        <span>{topics} topics</span>
        <span>{guides} guides</span>
        <span className="xl:hidden">
          Independent guide · Not the City Government
        </span>
      </p>
    </section>
  );
}

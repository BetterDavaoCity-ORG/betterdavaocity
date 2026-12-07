import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import SheetBand from '../ui/SheetBand';
import {
  ARTWORK_ARTIST,
  ARTWORK_SOURCE,
  ARTWORK_TITLE,
} from '../../data/artwork';

const PEOPLES = [
  'Lumad',
  'Visayan',
  'Tagalog',
  'Ilocano',
  'Muslim',
  'and more',
];

/** The city's people, in the words of its history, beside its artwork. */
export default function MeltingPotSection() {
  const { t } = useTranslation('common');

  return (
    <section
      aria-labelledby="melting-pot-title"
      className="site-container pt-10 md:pt-14"
    >
      <SheetBand
        id="melting-pot-title"
        title="Davao, the Melting Pot of the Philippines"
        slug={<span className="hidden sm:inline">1620 to today</span>}
      />
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] border-x border-b border-navy-900">
        {/* Hidden on phones: browsers skip lazy images that are not
            displayed, so the ~180 KB artwork never downloads there. */}
        <figure className="hidden sm:block p-4 lg:p-5 lg:border-r border-navy-200 max-lg:border-b">
          <img
            src={t('history.middleImageSrc')}
            alt={t('history.middleImageAlt')}
            width="900"
            height="636"
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
          />
          <figcaption className="mt-2.5 slug normal-case tracking-normal text-navy-500">
            <a
              href={ARTWORK_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-navy-900"
            >
              “{ARTWORK_TITLE}”
            </a>{' '}
            by {ARTWORK_ARTIST}
          </figcaption>
        </figure>
        <div className="px-4 py-5 sm:px-5 lg:px-8 lg:py-8 flex flex-col">
          <p className="text-lg md:text-xl leading-relaxed text-navy-800 max-w-[46ch]">
            {t('history.extraInfoDesc')}
          </p>
          <ul
            className="grid grid-cols-2 sm:grid-cols-3 mt-6 border-t border-navy-200"
            aria-label="Peoples of Davao"
          >
            {PEOPLES.map(p => (
              <li
                key={p}
                className="py-2.5 border-b border-navy-200 text-base font-semibold text-navy-900"
              >
                {p}
              </li>
            ))}
          </ul>
          <Link
            to="/history"
            className="inline-flex items-center self-start min-h-11 mt-4 font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900"
          >
            Read the city's history, 1620 to today
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

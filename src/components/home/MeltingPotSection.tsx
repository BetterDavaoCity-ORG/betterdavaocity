import { Link } from 'react-router-dom';
import { useTranslation } from '../../hooks/useTranslation';
import { ArrowRight } from 'lucide-react';
import SheetBand from '../ui/SheetBand';
import {
  ARTWORK_ARTIST,
  ARTWORK_SOURCE,
  ARTWORK_TITLE,
} from '../../data/artwork';
import ExternalLink from '../ui/ExternalLink';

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
  const { t } = useTranslation();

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
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] lg:gap-x-10">
        {/* Hidden on phones: browsers skip lazy images that are not
            displayed, so the ~180 KB artwork never downloads there. */}
        <figure className="hidden sm:block pt-2 pb-6 lg:pb-0">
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
            <ExternalLink
              href={ARTWORK_SOURCE}
              className="underline underline-offset-2 hover:text-navy-900"
            >
              “{ARTWORK_TITLE}”
            </ExternalLink>{' '}
            by {ARTWORK_ARTIST}
          </figcaption>
        </figure>
        <div className="pt-2 flex flex-col">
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
            className="inline-flex items-center self-start min-h-11 mt-4 font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
          >
            Read the city's history, 1620 to today
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

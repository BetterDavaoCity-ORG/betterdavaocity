import { useTranslation } from 'react-i18next';
import PageHeader from '../ui/PageHeader';
import SheetBand from '../ui/SheetBand';
import {
  ARTWORK_ARTIST,
  ARTWORK_SOURCE,
  ARTWORK_TITLE,
} from '../../data/artwork';

const EVENT_KEYS = [
  '1620',
  '1848',
  '1867',
  '1868',
  '1890s',
  '1898',
  '1903–1925',
  '1936',
  '1937',
  '1941',
  '1945',
  'post-1945',
  'today',
] as const;

/**
 * The history of Davao as a posted timeline: one ruled row per event, the
 * year as a mono date column, the source at the foot of the sheet.
 */
export default function HistorySection() {
  const { t } = useTranslation('common');

  return (
    <div className="site-container py-6 md:py-10">
      <PageHeader
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'History of Davao City' },
        ]}
        title={t('history.title')}
        tone="plain"
        lead="How Davao grew from a river settlement into the Melting Pot of the Philippines."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-x-12 gap-y-10">
        <section aria-labelledby="timeline-title" className="min-w-0">
          <SheetBand
            id="timeline-title"
            title="Timeline"
            slug="1620 to today"
          />
          <div className="border-b border-navy-200">
            <ol>
              {EVENT_KEYS.map(key => (
                <li
                  key={key}
                  className="grid grid-cols-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] gap-x-5 gap-y-1 py-4 border-t border-navy-200 first:border-t-0"
                >
                  <p className="font-mono text-sm font-medium uppercase tracking-[0.04em] tabular-nums text-navy-900 sm:pt-0.5">
                    {t(`history.events.${key}.year`)}
                  </p>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-navy-900 text-balance">
                      {t(`history.events.${key}.title`)}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-navy-800 max-w-[68ch]">
                      {t(`history.events.${key}.text`)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="py-4 border-t border-navy-200 text-sm text-navy-700">
              <span className="slug text-navy-500 mr-2">Source</span>
              <a
                href="https://davaocity.gov.ph/wp-content/uploads/2018/09/Davao-History.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900 hover:decoration-2"
              >
                Davao: A Brief History (PDF)
              </a>
              , City Government of Davao, 2018.
            </p>
          </div>
        </section>

        <figure className="hidden lg:block lg:sticky lg:top-24 self-start">
          <img
            src={t('history.middleImageSrc')}
            alt={t('history.middleImageAlt')}
            width="900"
            height="636"
            loading="lazy"
            decoding="async"
            className="w-full h-auto border border-navy-900"
          />
          <figcaption className="mt-2 text-sm text-navy-700">
            <a
              href={ARTWORK_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-primary-700 hover:decoration-2"
            >
              “{ARTWORK_TITLE}”
            </a>{' '}
            by {ARTWORK_ARTIST}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

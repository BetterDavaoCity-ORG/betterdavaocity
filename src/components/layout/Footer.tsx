import React from 'react';
// Lucide marks its brand icons deprecated; if an upgrade drops them, swap in
// inline SVGs from the brands' own press kits.
import { Facebook, Github } from 'lucide-react';
import { footerNavigation } from '../../data/navigation';
import { FACEBOOK_URL, REPO_URL } from '../../data/repo';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { INSIGHTS_ENABLED } from './SiteInsights';

const FOOTER_LINK =
  'inline-flex items-center min-h-11 text-navy-200 hover:text-white hover:underline underline-offset-4 text-sm transition-colors';

// Set at build time from git; see contentUpdatedAt in vite.config.ts.
const CONTENT_UPDATED = __CONTENT_UPDATED_AT__
  ? new Date(__CONTENT_UPDATED_AT__)
  : null;

const Footer: React.FC = () => {
  const { t } = useTranslation('common');

  return (
    <footer className="text-white" data-dark-surface>
      <div className="relative bg-navy-950">
        {/* Davao is the Durian Capital of the Philippines: the husk mark,
            cropped by the footer's bottom edge. */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <img
            src="/durian-mark.svg"
            alt=""
            width="240"
            height="300"
            loading="lazy"
            decoding="async"
            className="absolute -bottom-12 right-[4%] h-80 lg:h-96 w-auto max-w-none"
          />
        </div>
        <div className="relative site-container pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <img
                src="/BetterDavaoCity-logo-stacked-white.svg"
                alt={import.meta.env.VITE_WEBSITE_URL || 'BetterDavaoCity.org'}
                width="801"
                height="311"
                loading="lazy"
                decoding="async"
                className="mb-4 h-16 w-auto max-w-full"
              />
              <p className="text-navy-200 text-sm max-w-xs">
                An independent, community-run portal to Davao City government
                services. Not affiliated with the City Government of Davao.
              </p>
              {/* BetterGov mark without the seal ring. bettergov.ph publishes
                only the ringed emblem; this white export is the one
                BetterMalolos.org uses in its footer. */}
              <a
                href="https://bettergov.ph"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 flex items-center gap-3 max-w-xs text-sm text-navy-200"
              >
                <img
                  src="/bettergov-mark-white.svg"
                  alt=""
                  width="1080"
                  height="1080"
                  loading="lazy"
                  decoding="async"
                  className="size-12 shrink-0"
                />
                <span>
                  Part of the{' '}
                  <span className="font-semibold text-white underline underline-offset-4 group-hover:no-underline">
                    BetterGov.ph
                  </span>{' '}
                  movement
                </span>
              </a>
              {/* Volunteer-built: no public funds are spent on this site. */}
              <p className="mt-4 inline-flex items-baseline gap-2 px-3 py-2 rounded-sm border border-navy-700 text-sm text-navy-200">
                Public funds spent on this site
                <span className="slug text-base font-bold text-white">₱0</span>
              </p>
            </div>

            {footerNavigation.mainSections.map(section => (
              <div key={section.title}>
                <h2 className="slug text-white pb-2 mb-1 border-b border-navy-700">
                  {section.title}
                </h2>
                <ul>
                  {section.links.map(link => (
                    <li key={link.label}>
                      {link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={FOOTER_LINK}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.href} className={FOOTER_LINK}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-navy-700 mt-10 pt-6 flex flex-col md:flex-row justify-between gap-4 text-navy-200 text-sm">
            <div>
              <p>{t('footer.copyright')}</p>
              {CONTENT_UPDATED && !isNaN(CONTENT_UPDATED.getTime()) && (
                <p className="mt-1">
                  Content last updated{' '}
                  <time dateTime={__CONTENT_UPDATED_AT__}>
                    {CONTENT_UPDATED.toLocaleDateString('en-PH', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                      timeZone: 'Asia/Manila',
                    })}
                  </time>
                </p>
              )}
              <p className="mt-1 text-xs">
                {t('footer.dataCredits')}{' '}
                <a
                  href="https://www.exchangerate-api.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Exchange Rate API
                </a>
                ; {t('footer.weatherCredits')}{' '}
                <a
                  href="https://open-meteo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Open-Meteo
                </a>
                .
              </p>
              {/* The home page artwork: Skyline.tsx and davao-barangays.svg. */}
              <p className="mt-1 text-xs">
                Mount Apo skyline: USGS SRTM elevation data, via{' '}
                <a
                  href="https://registry.opendata.aws/terrain-tiles/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Mapzen Terrain Tiles
                </a>
                . Barangay map: NAMRIA and PSA, via{' '}
                <a
                  href="https://data.humdata.org/dataset/cod-ab-phl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  OCHA
                </a>{' '}
                (
                <a
                  href="https://creativecommons.org/licenses/by/3.0/igo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  CC BY-IGO
                </a>
                ), simplified.
              </p>
              {INSIGHTS_ENABLED && (
                <p className="mt-1 text-xs">
                  We count visits and measure page speed with Vercel{' '}
                  <a
                    href="https://vercel.com/docs/analytics/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-white"
                  >
                    Web Analytics
                  </a>{' '}
                  and{' '}
                  <a
                    href="https://vercel.com/docs/speed-insights/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-white"
                  >
                    Speed Insights
                  </a>
                  . They use no cookies and do not identify you. What you type
                  in search is not sent.
                </p>
              )}
            </div>
            <ul className="flex flex-wrap items-start gap-x-6">
              {FACEBOOK_URL && (
                <li>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${FOOTER_LINK} gap-2`}
                  >
                    <Facebook className="h-5 w-5 shrink-0" aria-hidden="true" />
                    Follow us on Facebook
                  </a>
                </li>
              )}
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${FOOTER_LINK} gap-2`}
                >
                  <Github className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Contribute on GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

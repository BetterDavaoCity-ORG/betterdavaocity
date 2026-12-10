import React from 'react';
// Lucide marks its brand icons deprecated; if an upgrade drops them, swap in
// inline SVGs from the brands' own press kits.
import { Facebook, Github } from 'lucide-react';
import { footerNavigation } from '../../data/navigation';
import { FACEBOOK_URL, REPO_URL } from '../../data/repo';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const FOOTER_LINK =
  'inline-flex items-center min-h-11 text-navy-200 hover:text-white hover:underline underline-offset-4 text-sm transition-colors';

// Set at build time from git; see contentUpdatedAt in vite.config.ts.
const CONTENT_UPDATED = __CONTENT_UPDATED_AT__
  ? new Date(__CONTENT_UPDATED_AT__)
  : null;

const Footer: React.FC = () => {
  const { t } = useTranslation('common');

  return (
    <footer
      className="bg-navy-950 text-white border-t-[3px] border-primary-600"
      data-dark-surface
    >
      <div className="site-container pt-12 pb-8">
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
    </footer>
  );
};

export default Footer;

import React from 'react';
import { footerNavigation } from '../../data/navigation';
import { REPO_URL } from '../../data/repo';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Wordmark from './Wordmark';

const FOOTER_LINK =
  'inline-flex items-center min-h-11 text-navy-200 hover:text-white hover:underline underline-offset-4 text-sm transition-colors';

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
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/logo-footer.png"
                alt=""
                width="214"
                height="160"
                decoding="async"
                className="h-12 w-auto"
              />
              <span className="min-w-0 break-words font-bold tracking-tight text-white text-lg leading-tight">
                <Wordmark name={import.meta.env.VITE_WEBSITE_URL} />
              </span>
            </div>
            <p className="text-navy-200 text-sm max-w-xs">
              An independent, community-run guide to Davao City government
              services. Not affiliated with the City Government of Davao.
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
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={FOOTER_LINK}
          >
            Contribute on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import common from './locales/en/common.json';

// The site is English-only for now (see CLAUDE.md), so the strings are
// bundled: the first render never waits on a network request for them.
// To add a language, import its common.json here and add a language
// detector back.
i18n.use(initReactI18next).init({
  resources: { en: { common } },
  lng: 'en',
  fallbackLng: 'en',
  debug: import.meta.env.DEV,
  defaultNS: 'common',
  ns: ['common'],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

import common from '../locales/en/common.json';

/**
 * Looks up a UI string in src/locales/en/common.json by its dotted key, such
 * as 'footer.copyright'. Returns the fallback (or the key) when it is
 * missing.
 *
 * The site is English-only for now (see CLAUDE.md), so this replaces
 * i18next, which cost about 15KB gzipped on every page for a handful of
 * strings. To add a language, bring i18next back with these same keys.
 */
export function t(key: string, fallback?: string): string {
  let value: unknown = common;
  for (const part of key.split('.')) {
    if (typeof value !== 'object' || value === null) break;
    value = (value as Record<string, unknown>)[part];
  }
  if (typeof value === 'string') return value;
  if (import.meta.env.DEV) console.warn(`Missing UI string: ${key}`);
  return fallback ?? key;
}

/** Kept as a hook so components read the same as with react-i18next. */
export const useTranslation = () => ({ t });

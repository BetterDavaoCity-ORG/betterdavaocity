import { execFileSync } from 'node:child_process';
import { defineConfig, type Plugin } from 'vite';
import yaml from 'js-yaml';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Imports a .yaml file as already-parsed data, so the YAML parser runs at
 * build time and never ships to the browser.
 */
function yamlAsData(): Plugin {
  return {
    name: 'yaml-as-data',
    enforce: 'pre',
    transform(code, id) {
      if (!/\.ya?ml$/.test(id)) return null;
      const data = yaml.load(code) ?? null;
      return { code: `export default ${JSON.stringify(data)};`, map: null };
    },
  };
}

/** Content paths only: code under src/data must not move the date. */
const CONTENT_PATHS = ['content', 'src/data/*.yaml', 'src/data/hotlines.ts'];

function git(...args: string[]): string {
  return execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
}

/**
 * Date of the last commit that changed the guide's content, for the footer's
 * "Content last updated" line. Empty, which hides the line, when git history
 * is unavailable or the date cannot be trusted. Vercel clones only recent
 * commits, and in a shallow clone the oldest fetched commit has no parent,
 * so git reports it as adding every file. A match on that commit is not a
 * real content change.
 */
function contentUpdatedAt(): string {
  try {
    const [date, parents = ''] = git(
      'log',
      '-1',
      '--format=%cI%x09%P',
      '--',
      ...CONTENT_PATHS
    ).split('\t');
    if (!date) return '';
    if (!parents && git('rev-parse', '--is-shallow-repository') === 'true') {
      return '';
    }
    return date;
  } catch {
    return '';
  }
}

// https://vite.dev/config/
export default defineConfig({
  define: {
    __CONTENT_UPDATED_AT__: JSON.stringify(contentUpdatedAt()),
    // Vercel sets VERCEL=1 in its builds. Elsewhere (local dev, S3, Netlify)
    // the /_vercel/* analytics scripts do not exist, so SiteInsights stays off.
    __VERCEL_INSIGHTS__: JSON.stringify(process.env.VERCEL === '1'),
  },
  plugins: [yamlAsData(), react(), tailwindcss()],
  assetsInclude: ['**/*.md'],
});

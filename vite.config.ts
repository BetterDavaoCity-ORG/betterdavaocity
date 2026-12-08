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

// https://vite.dev/config/
export default defineConfig({
  plugins: [yamlAsData(), react(), tailwindcss()],
  assetsInclude: ['**/*.md'],
});

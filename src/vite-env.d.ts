/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Site name shown in the header and footer. Unset on a fresh clone. */
  readonly VITE_WEBSITE_URL?: string;
}

/** ISO date of the last content commit, or '' (define in vite.config.ts). */
declare const __CONTENT_UPDATED_AT__: string;

// .yaml files are parsed at build time (yamlAsData in vite.config.ts).
declare module '*.yaml' {
  const data: unknown;
  export default data;
}

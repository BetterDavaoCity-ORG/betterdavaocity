/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Site name shown in the header and footer. Unset on a fresh clone. */
  readonly VITE_WEBSITE_URL?: string;
  /** Set by Vercel at build time; see SiteInsights.tsx. */
  readonly VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG?: string;
  readonly VITE_VERCEL_OBSERVABILITY_BASEPATH?: string;
}

/** ISO date of the last content commit, or '' (define in vite.config.ts). */
declare const __CONTENT_UPDATED_AT__: string;

/** True in builds made on Vercel (define in vite.config.ts). */
declare const __VERCEL_INSIGHTS__: boolean;

// .yaml files are parsed at build time (yamlAsData in vite.config.ts).
declare module '*.yaml' {
  const data: unknown;
  export default data;
}

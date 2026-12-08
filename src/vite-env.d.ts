/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Site name shown in the header and footer. Unset on a fresh clone. */
  readonly VITE_WEBSITE_URL?: string;
}

// .yaml files are parsed at build time (yamlAsData in vite.config.ts).
declare module '*.yaml' {
  const data: unknown;
  export default data;
}

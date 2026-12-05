/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Site name shown in the header and footer. Unset on a fresh clone. */
  readonly VITE_WEBSITE_URL?: string;
}

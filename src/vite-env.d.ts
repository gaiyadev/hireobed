/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORM_ENDPOINT?: string
}

/** The year the site was built. Set in vite.config.ts. */
declare const __BUILD_YEAR__: number

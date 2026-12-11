/// <reference types="vite/client" />

/** Build day (YYYY-MM-DD), set in vite.config.ts. */
declare const __BUILD_DATE__: string;

interface ImportMetaEnv {
  /** Cloudflare Web Analytics beacon token (public). Unset: no analytics. */
  readonly VITE_CF_BEACON_TOKEN?: string;
  /** Cloudflare Turnstile site key (public) for "Signaler un problème". Unset: the button opens a GitHub issue form. */
  readonly VITE_TURNSTILE_SITE_KEY?: string;
}

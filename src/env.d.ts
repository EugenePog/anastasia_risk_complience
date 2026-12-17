interface ImportMetaEnv {
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
  readonly PUBLIC_SHOW_DRAFTS?: string;
}

interface Window {
  turnstile?: { reset: () => void };
}

declare module 'cloudflare:workers' {
  export const env: import('./lib/contact').ContactEnv;
}

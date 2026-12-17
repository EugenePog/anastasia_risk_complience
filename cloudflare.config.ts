import { existsSync, readFileSync } from 'node:fs';
import { bindings, defineConfig } from 'cf/config';

const domain = process.env.SITE_DOMAIN;

// A declared secret blocks every deploy until it has a value, so production secrets are not declared:
// they are set in the Cloudflare dashboard and deploys keep them (docs/cloudflare-setup.md).
// Locally, the names found in .dev.vars are declared so that `dev` and `preview` can read them.
const localSecrets = existsSync('.dev.vars')
  ? [...readFileSync('.dev.vars', 'utf8').matchAll(/^([A-Z_]+)=/gm)].map(([, name]) => [name, bindings.secret()])
  : [];

export default defineConfig({
  worker: {
    name: 'anastasiia-portfolio',
    compatibilityDate: '2026-12-01',
    // With SITE_DOMAIN set, the deploy attaches the domain (it must be active on the same account).
    domains: domain ? [domain] : undefined,
    workersDev: true,
    env: {
      // 5 contact messages per minute per visitor IP
      CONTACT_LIMITER: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
      ...Object.fromEntries(localSecrets),
    },
    observability: { enabled: true },
  },
});

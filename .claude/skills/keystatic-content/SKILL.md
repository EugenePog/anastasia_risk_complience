---
name: keystatic-content
description: Use when setting up or changing Keystatic, the content schema (articles, cases, talks, timeline), or the owner's editing flow in this Astro portfolio.
---

# Keystatic content (this repo)

Goal from the requirements: the owner adds or edits blog posts from a browser without touching layouts. Each article stores title, slug, date, category, summary, body **or** external URL, and social preview metadata.

## As built in this repo (wins over the general notes below)
- `npm run cms` edits files on disk. It runs without the Cloudflare adapter because local storage needs Node's file system. `npm run dev` has no `/keystatic`.
- Collections: `articles`, `cases`, `initiatives`, `expertise`, `talks`, `timeline`. Fields are in `src/content.config.ts`. Every article has text and a page at `/insights/{slug}`; `originalUrl` only credits LinkedIn. Links between entries use `reference()` and `fields.relationship`.
- Production builds include `/keystatic` only when `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` is set. The GitHub App is created by hand (`docs/cloudflare-setup.md`, part D): Keystatic's own setup flow writes a local `.env`, which a Worker cannot do.

## Setup (Astro 7 + Keystatic, checked Dec 2026)
```sh
npx astro add react markdoc
npm install @keystatic/core @keystatic/astro
```
`astro.config.mjs`: `integrations: [react(), markdoc(), keystatic(), sitemap()]`, `adapter: cloudflare()`, `output: 'static'`.
Admin UI: `http://127.0.0.1:4321/keystatic` in dev.

## Single source of truth for the schema
`keystatic.config.ts` (editor forms) and `src/content.config.ts` (Astro types) must describe the **same fields**. Change both in the same commit. Astro's schema is the validator: if Keystatic writes something Astro rejects, the build fails, which is what we want.

### Articles
Keystatic (`keystatic.config.ts`):
```ts
import { config, collection, fields } from '@keystatic/core';

const storage = import.meta.env.PROD
  ? { kind: 'github' as const, repo: { owner: 'OWNER', name: 'REPO' } } // TODO(confirm): GitHub repo
  : { kind: 'local' as const };

export default config({
  storage,
  ui: { brand: { name: 'Anastasiia Kurdiukova' } },
  collections: {
    articles: collection({
      label: 'Articles',
      slugField: 'title',
      path: 'src/content/articles/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        category: fields.select({
          label: 'Topic',
          options: [
            { label: 'AI Risk Series', value: 'ai-risk-series' },
            { label: 'Enterprise risk & controls', value: 'enterprise-risk-controls' },
            { label: 'Ethics & compliance', value: 'ethics-compliance' },
          ],
          defaultValue: 'ai-risk-series',
        }),
        summary: fields.text({ label: 'One-sentence takeaway', multiline: true, validation: { length: { min: 20, max: 200 } } }),
        externalUrl: fields.url({ label: 'LinkedIn / external URL (leave empty for an article on this site)' }),
        ogImage: fields.image({ label: 'Social preview image', directory: 'src/assets/og', publicPath: '/src/assets/og/' }),
        draft: fields.checkbox({ label: 'Draft (hidden)', defaultValue: false }),
        body: fields.markdoc({ label: 'Body (only for articles on this site)' }),
      },
    }),
  },
});
```
Astro (`src/content.config.ts`):
```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.mdoc' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['ai-risk-series', 'enterprise-risk-controls', 'ethics-compliance']),
    summary: z.string().min(20).max(200),
    externalUrl: z.string().url().optional().nullable(),
    ogImage: image().optional().nullable(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { articles /*, cases, talks, timeline */ };
```

### Routing rules
- Blog card links to `externalUrl` (with `rel="noopener"` and a "LinkedIn ↗" label) when set, else to `/blog/{id}`.
- `getStaticPaths` in `src/pages/blog/[slug].astro` only returns entries **without** `externalUrl` and not `draft`.
- Hide drafts everywhere in production. Sort by `date` desc; AI Risk Series first on `/blog` as the brief says.
- An internal article with an empty body must fail the build (add a check in `getStaticPaths`).

### Other collections (YAML data, no body)
Use `format: { data: 'yaml' }` with `path: 'src/content/<name>/*'` and a `glob(... '**/*.yaml')` loader.
- `cases`: number, title, organisation, sector, group (enterprise-risk / technology-operational / ethics-regulation), remit, action, outcome, headlineFigure, headlineLabel, featured (bool), order.
- `talks`: title, audience, summary, order.
- `timeline`: organisation, role, start, end (or "present"), remit line, linkedCase (number, optional), order.
Homepage singletons (hero text, metrics, bios) can be a Keystatic `singleton` saved as YAML in `src/content/site/`. Only do this if the owner needs to edit them; otherwise keep in code.

## Production editing (GitHub mode)
- Storage `github` needs: a GitHub repo, a GitHub App created through the Keystatic admin's setup flow (it writes the values once), and env vars on Cloudflare:
  `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` (secrets) and `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` (public).
- The editor signs in with a GitHub account that has write access. Each save is a commit to the default branch, which triggers a rebuild (see cloudflare-deploy skill).
- Verify `/keystatic` works on the deployed Worker before handing it to the owner. If the admin routes misbehave on Workers, fall back to `local` storage in dev only and edit via PRs, and tell Eugene.

## Owner guide (write to `docs/editing-guide.md` once deployed)
Short, non-technical: open `/keystatic`, sign in with GitHub, Articles → Add, fill title/date/topic/takeaway, paste LinkedIn URL **or** write the body, Save; live in about 1–2 minutes.

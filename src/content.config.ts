// Keep the fields in step with keystatic.config.ts (the editor forms).
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const yaml = (name: string) => glob({ base: `./src/content/${name}`, pattern: '**/*.yaml' });

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.mdoc' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      date: z.coerce.date(),
      category: z.enum(['responsible-ai', 'enterprise-risk', 'leadership-integrity']),
      summary: z.string().min(20).max(200),
      originalUrl: z.url({ protocol: /^https$/ }).nullish(),
      case: reference('cases').nullish(),
      cover: image().nullish(),
      ogImage: image().nullish(),
      draft: z.boolean().default(false),
    }),
});

// One record per case. Cards, detail pages and initiative cards all read from it.
const cases = defineCollection({
  loader: yaml('cases'),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().max(36), // page title and links
    organisation: z.string(),
    context: z.string().default(''),
    period: z.string().default(''),
    status: z.enum(['completed', 'ongoing']),
    placement: z.enum(['flagship', 'current', 'index']),
    order: z.number(),
    figure: z.string().default(''),
    figureLabel: z.string().default(''),
    cardTitle: z.string(), // shorter heading on cards
    summary: z.string().max(240), // card text
    description: z.string().max(155), // search results
    challenge: z.string().default(''),
    mandate: z.array(z.string()).min(1),
    approach: z.array(z.string()).default([]),
    // Achievements with their own #address, for precise links from the initiative cards.
    sections: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), title: z.string(), points: z.array(z.string()).min(1) })).default([]),
    impact: z.array(z.string()).min(1),
    evidence: z.array(z.object({ figure: z.string(), label: z.string() })).default([]),
    skills: z.array(z.string()).default([]),
    related: z.array(reference('cases')).default([]),
  }),
});

const initiatives = defineCollection({
  loader: yaml('initiatives'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    achievements: z
      .array(
        z.object({
          organisation: z.string(),
          headline: z.string(),
          label: z.string().default(''),
          case: reference('cases').nullish(),
          section: z.string().default(''),
        }),
      )
      .min(1),
    text: z.string(),
  }),
});

const expertise = defineCollection({
  loader: yaml('expertise'),
  schema: z.object({
    title: z.string(),
    label: z.string(),
    order: z.number(),
    summary: z.string(),
    capabilities: z.array(z.string()).min(3).max(5),
    value: z.string(),
    case: reference('cases'),
  }),
});

const talks = defineCollection({
  loader: yaml('talks'),
  schema: z.object({
    title: z.string(),
    audience: z.string(),
    takeaways: z.array(z.string()).min(2).max(3),
    case: reference('cases').nullish(),
    order: z.number(),
  }),
});

const timeline = defineCollection({
  loader: yaml('timeline'),
  schema: z.object({
    organisation: z.string(),
    period: z.string(),
    headline: z.string(),
    current: z.boolean().default(false),
    order: z.number(),
    roles: z.array(z.object({ title: z.string(), dates: z.string().default('') })),
    text: z.string(),
    cases: z.array(reference('cases')).default([]),
  }),
});

export const collections = { articles, cases, initiatives, expertise, talks, timeline };

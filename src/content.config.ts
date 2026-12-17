// Keep the fields in step with keystatic.config.ts (the editor forms).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.mdoc' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      date: z.coerce.date(),
      category: z.enum(['ai-risk-series', 'enterprise-risk-controls', 'ethics-compliance']),
      summary: z.string().min(20).max(200),
      externalUrl: z.url({ protocol: /^https$/ }).nullish(),
      ogImage: image().nullish(),
      draft: z.boolean().default(false),
    }),
});

const cases = defineCollection({
  loader: glob({ base: './src/content/cases', pattern: '**/*.yaml' }),
  schema: z.object({
    title: z.string(),
    organisation: z.string(),
    context: z.string().default(''),
    placement: z.enum(['featured', 'supporting', 'list']),
    order: z.number(),
    figure: z.string(),
    figureLabel: z.string().default(''),
    remit: z.string().default(''),
    action: z.string().default(''),
    outcome: z.string().default(''),
  }),
});

const talks = defineCollection({
  loader: glob({ base: './src/content/talks', pattern: '**/*.yaml' }),
  schema: z.object({ title: z.string(), audience: z.string(), summary: z.string(), order: z.number() }),
});

const timeline = defineCollection({
  loader: glob({ base: './src/content/timeline', pattern: '**/*.yaml' }),
  schema: z.object({
    organisation: z.string(),
    period: z.string(),
    order: z.number(),
    linkToCases: z.boolean().default(false),
    roles: z.array(z.object({ title: z.string(), dates: z.string().default(''), text: z.string() })),
  }),
});

export const collections = { articles, cases, talks, timeline };

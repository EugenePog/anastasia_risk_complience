import { getCollection, type CollectionEntry } from 'astro:content';
import { categories } from '../config/site';

export type Article = CollectionEntry<'articles'>;

/** Drafts show in `npm run dev` and in the test build, never on the live site. */
const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

/** Newest first. */
export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection('articles', ({ data }) => showDrafts || !data.draft);
  return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Newest first, with the AI Risk Series ahead of the other topics. */
export async function getArticlesSeriesFirst(): Promise<Article[]> {
  const rank = (a: Article) => Number(a.data.category !== 'ai-risk-series');
  return (await getArticles()).sort((a, b) => rank(a) - rank(b));
}

export function describe({ id, data }: Article) {
  const external = Boolean(data.externalUrl);
  const onLinkedIn = external && /(^|\.)linkedin\.com$/.test(new URL(data.externalUrl!).hostname);
  return {
    href: data.externalUrl ?? `/blog/${id}`,
    external,
    destination: onLinkedIn ? 'LinkedIn' : external ? 'External site' : 'On this site',
    topic: categories[data.category],
    date: data.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
    isoDate: data.date.toISOString().slice(0, 10),
  };
}

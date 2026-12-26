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

export function describe({ id, data }: Article) {
  return {
    href: `/insights/${id}`,
    topic: categories[data.category],
    date: data.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
    isoDate: data.date.toISOString().slice(0, 10),
  };
}

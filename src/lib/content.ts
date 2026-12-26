import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Case = CollectionEntry<'cases'>;

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export const getCases = async () => (await getCollection('cases')).sort(byOrder);
export const getExpertise = async () => (await getCollection('expertise')).sort(byOrder);
export const getTalks = async () => (await getCollection('talks')).sort(byOrder);
export const getTimeline = async () => (await getCollection('timeline')).sort(byOrder);

/** An achievement without its own headline shows the figure of its case, so the two cannot drift apart. */
export async function getInitiatives() {
  const entries = (await getCollection('initiatives')).sort(byOrder);
  return Promise.all(
    entries.map(async ({ data }) => ({
      ...data,
      achievements: await Promise.all(
        data.achievements.map(async (item) => {
          const source = item.case ? await getEntry(item.case) : undefined;
          return { organisation: item.organisation, headline: item.headline || source!.data.figure, source };
        }),
      ),
    })),
  );
}

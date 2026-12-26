import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Case = CollectionEntry<'cases'>;

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export const getCases = async () => (await getCollection('cases')).sort(byOrder);
export const getExpertise = async () => (await getCollection('expertise')).sort(byOrder);
export const getTalks = async () => (await getCollection('talks')).sort(byOrder);
export const getTimeline = async () => (await getCollection('timeline')).sort(byOrder);

/** Each achievement gets the address of the exact section it links to. A wrong case or section stops the build. */
export async function getInitiatives() {
  const entries = (await getCollection('initiatives')).sort(byOrder);
  return Promise.all(
    entries.map(async ({ id, data }) => ({
      ...data,
      achievements: await Promise.all(
        data.achievements.map(async (item) => {
          if (!item.case) return { ...item, link: undefined };
          const source = await getEntry(item.case);
          const section = source?.data.sections.find((entry) => entry.id === item.section);
          if (!section) throw new Error(`Initiative "${id}": case "${item.case.id}" has no section "${item.section}".`);
          return { ...item, link: { href: `/leadership/${source!.id}#${section.id}`, title: section.title } };
        }),
      ),
    })),
  );
}

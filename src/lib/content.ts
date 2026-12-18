import { getCollection, type CollectionEntry } from 'astro:content';

export type Kind = 'actualites' | 'conseils';
export const kindPath: Record<Kind, string> = { actualites: '/actualites', conseils: '/conseils-sante' };
export const kindLabel: Record<Kind, string> = { actualites: 'Actualité', conseils: 'Conseil santé' };

export async function published<K extends Kind>(kind: K) {
  const items = await getCollection(kind, ({ data }) => import.meta.env.DEV || !data.draft);
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()) as CollectionEntry<K>[];
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Douala' });

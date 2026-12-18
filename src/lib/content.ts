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

export async function events() {
  const items = await getCollection('evenements', ({ data }) => import.meta.env.DEV || !data.draft);
  const now = Date.now();
  const upcoming = items.filter((e) => (e.data.end ?? e.data.start).getTime() >= now).sort((a, b) => a.data.start.getTime() - b.data.start.getTime());
  const past = items.filter((e) => (e.data.end ?? e.data.start).getTime() < now).sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
  return { upcoming, past };
}

export const formatTime = (d: Date) =>
  d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Douala' }).replace(':', ' h ');

export const dayParts = (d: Date) => ({
  day: d.toLocaleDateString('fr-FR', { day: 'numeric', timeZone: 'Africa/Douala' }),
  month: d.toLocaleDateString('fr-FR', { month: 'short', timeZone: 'Africa/Douala' }).replace('.', ''),
  year: d.toLocaleDateString('fr-FR', { year: 'numeric', timeZone: 'Africa/Douala' }),
});

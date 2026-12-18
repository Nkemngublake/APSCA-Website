import { getCollection, type CollectionEntry } from 'astro:content';
import { type Lang, locale, u } from '../i18n';

export type Kind = 'actualites' | 'conseils';
export const kindPath: Record<Kind, string> = { actualites: '/actualites', conseils: '/conseils-sante' };
export const kindLabel: Record<Kind, string> = { actualites: 'Actualité', conseils: 'Conseil santé' };
const kindLabelEn: Record<Kind, string> = { actualites: 'News', conseils: 'Health tip' };

export const pathFor = (kind: Kind, lang: Lang = 'fr') => u(kindPath[kind], lang);
export const labelFor = (kind: Kind, lang: Lang = 'fr') => (lang === 'en' ? kindLabelEn : kindLabel)[kind];

/** Published entries of a kind, newest first. English entries live in src/content/en/. */
export async function published<K extends Kind>(kind: K, lang: Lang = 'fr') {
  const name = (lang === 'en' ? `${kind}En` : kind) as any;
  const items = await getCollection(name, ({ data }: any) => import.meta.env.DEV || !data.draft);
  return (items as any[]).sort((a, b) => b.data.date.getTime() - a.data.date.getTime()) as CollectionEntry<K>[];
}

export const formatDate = (d: Date, lang: Lang = 'fr') =>
  d.toLocaleDateString(locale(lang), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Douala' });

export async function events() {
  const items = await getCollection('evenements', ({ data }) => import.meta.env.DEV || !data.draft);
  const now = Date.now();
  const upcoming = items.filter((e) => (e.data.end ?? e.data.start).getTime() >= now).sort((a, b) => a.data.start.getTime() - b.data.start.getTime());
  const past = items.filter((e) => (e.data.end ?? e.data.start).getTime() < now).sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
  return { upcoming, past };
}

export const formatTime = (d: Date, lang: Lang = 'fr') => {
  const s = d.toLocaleTimeString(locale(lang), { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Douala' });
  return lang === 'en' ? s : s.replace(':', ' h ');
};

export const dayParts = (d: Date, lang: Lang = 'fr') => ({
  day: d.toLocaleDateString(locale(lang), { day: 'numeric', timeZone: 'Africa/Douala' }),
  month: d.toLocaleDateString(locale(lang), { month: 'short', timeZone: 'Africa/Douala' }).replace('.', ''),
  year: d.toLocaleDateString(locale(lang), { year: 'numeric', timeZone: 'Africa/Douala' }),
});

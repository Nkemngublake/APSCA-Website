import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per article. Copy an existing file to add a new one.
const article = z.object({
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string(),
  topic: z.string(),               // short word shown on the cover, e.g. "Choléra"
  color: z.enum(['indigo', 'eau', 'rose', 'vert', 'ocre']).default('indigo'),
  image: z.string().optional(),    // path in /public, e.g. /images/actualites/csu-garoua.webp
  imageAlt: z.string().optional(),
  place: z.string().optional(),
  gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),  // extra photos shown under the text
  draft: z.boolean().default(false),
});

// Events and webinars. One Markdown file per event.
const evenement = z.object({
  title: z.string(),
  start: z.coerce.date(),               // date and time, e.g. 2027-01-28T10:00:00+01:00 (heure du Cameroun)
  end: z.coerce.date().optional(),
  format: z.enum(['Webinaire', 'Présentiel', 'Hybride']),
  place: z.string().optional(),         // city and venue for in-person events
  summary: z.string(),
  registration: z.string().url().optional(),  // registration link (Zoom, Google Form, Teams...)
  recording: z.string().url().optional(),     // replay link after the event
  speakers: z.array(z.string()).default([]),
  topic: z.string().default('Webinaire'),
  color: z.enum(['indigo', 'eau', 'rose', 'vert', 'ocre']).default('indigo'),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  draft: z.boolean().default(false),
});

export const collections = {
  evenements: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/evenements' }), schema: evenement }),
  actualites: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/actualites' }), schema: article }),
  conseils: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/conseils' }), schema: article }),
  // English versions: same file name as the French one, so the two pages link to each other.
  actualitesEn: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/en/actualites' }), schema: article }),
  conseilsEn: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/en/conseils' }), schema: article }),
};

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

export const collections = {
  actualites: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/actualites' }), schema: article }),
  conseils: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/conseils' }), schema: article }),
};

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const catatan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/catatan' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.string(),
    tags: z.array(z.string()).default([]),
    reading: z.number().default(4),
    draft: z.boolean().default(false),
  }),
});

export const collections = { catatan };

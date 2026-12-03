import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import islands from './data/islands.json';

const islandIds = islands.map((i) => i.id) as [string, ...string[]];

// Each visit lives in its own folder: src/content/visits/<folder>/index.md
// Any photos dropped in that folder appear in the gallery automatically.
const visits = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/visits' }),
  schema: ({ image }) =>
    z.object({
      island: z.enum(islandIds),
      title: z.string().optional(),
      date: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      route: z.string().optional(),
      weather: z.string().optional(),
      bestBit: z.string().optional(),
      rating: z.number().min(0).max(5).optional(),
      cover: image().optional(),
      captions: z.record(z.string(), z.string()).optional(),
      sample: z.boolean().optional(),
    }),
});

export const collections = { visits };

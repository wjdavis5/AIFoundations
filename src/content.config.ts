import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const weeks = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/weeks' }),
  schema: z.object({
    id: z.string(),
    week: z.number().int().min(0).max(15),
    module: z.number().int().min(0).max(5),
    moduleLabel: z.string(),
    title: z.string(),
    aima: z.string(),
    analogy: z.string(),
    deliverable: z.string(),
    objectives: z.array(z.string()),
    status: z.string().default('Foundation Guide (Phase 1)'),
  }),
});

export const collections = { weeks };

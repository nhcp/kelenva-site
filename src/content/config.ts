import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['microsoft', 'devops']).default('devops'),
    status: z.enum(['complete', 'in-progress']).default('complete'),
    draft: z.boolean().default(false),
    tags: z.array(z.string()),
    stack: z.array(z.string()),
    environment: z.string().optional(),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    coverImage: z.string().optional(),
    documents: z.array(z.object({ title: z.string(), href: z.string() })).default([]),
    date: z.date(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects };

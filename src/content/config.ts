import { defineCollection, z } from 'astro:content';

const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  category: z.enum(['microsoft', 'devops']).default('devops'),
  status: z.enum(['complete', 'in-progress']).default('complete'),
  draft: z.boolean().default(false),
  tags: z.array(z.string()),
  stack: z.array(z.string()),
  environment: z.string().optional(),
  result: z.string().optional(),
  repoUrl: z.string().url().optional(),
  demoUrl: z.string().url().optional(),
  coverImage: z.string().optional(),
  brief: z.object({ problem: z.string(), solution: z.string(), why: z.string() }).optional(),
  facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  highlights: z.array(z.object({ label: z.string(), text: z.string() })).default([]),
  incidents: z.array(z.object({
    id: z.string(),
    title: z.string(),
    status: z.enum(['planned', 'done']).default('planned'),
    test: z.string(),
    rootCause: z.string().optional(),
    foundWith: z.string().optional(),
    fix: z.string().optional(),
    images: z.array(z.object({ src: z.string(), caption: z.string() })).default([]),
  })).default([]),
  security: z.string().optional(),
  lessons: z.string().optional(),
  documents: z.array(z.object({ title: z.string(), href: z.string() })).default([]),
  date: z.date(),
  featured: z.boolean().default(false),
});

const docSchema = z.object({
  project: z.string(),
  title: z.string(),
  summary: z.string(),
  order: z.number().default(1),
  updated: z.date(),
});

export const collections = {
  projects: defineCollection({ type: 'content', schema: projectSchema }),
  'projects-de': defineCollection({ type: 'content', schema: projectSchema }),
  projectdocs: defineCollection({ type: 'content', schema: docSchema }),
  'projectdocs-de': defineCollection({ type: 'content', schema: docSchema }),
};

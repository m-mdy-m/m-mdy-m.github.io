import { defineCollection, z } from 'astro:content';

const thoughtsCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    mood: z.enum(['reflective', 'technical', 'personal', 'philosophical']).optional(),
  }),
});

const booksCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    status: z.enum(['in-progress', 'completed', 'planned']),
    repository: z.string().url(),
    pdf: z.string().url().optional(),
    cover: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const papersCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    keywords: z.array(z.string()).default([]),
    style: z.enum(['academic', 'personal']).default('personal'),
    status: z.enum(['draft', 'published']).default('published'),
    repository: z.string().url(),
    pdf: z.string().url().optional(),
    date: z.string().optional(),
  }),
});

export const collections = {
  thoughts: thoughtsCollection,
  books: booksCollection,
  papers: papersCollection,
};

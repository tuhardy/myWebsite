import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['前端工程', '设计交互', '学习笔记']),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number().int(),
    category: z.enum(['Web 应用', '效率工具', '创意实验']),
    tags: z.array(z.string()),
    visual: z.enum(['flow', 'mark', 'motion', 'shelf']),
    featured: z.boolean().default(false),
    order: z.number().int().default(99),
    repository: z.string().url().optional(),
    demo: z.string().url().optional(),
  }),
});

export const collections = { blog, projects };

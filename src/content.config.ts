import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['前端工程', '设计交互', '学习笔记', '创作复盘']),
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
    category: z.enum(['Web 应用', '效率工具', '创意实验', '影像创作']),
    tags: z.array(z.string()),
    visual: z.enum(['flow', 'mark', 'motion', 'shelf', 'hlq']),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    caseStudy: z.enum(['laoshan']).optional(),
    relatedPost: reference('blog').optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().int().default(99),
    repository: z.string().url().optional(),
    demo: z.string().url().optional(),
    playable: z.boolean().default(false),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/skills' }),
  schema: z.object({
    name: z.string(),
    displayName: z.string(),
    category: z.string(),
    domain: z.string().default('其他'),
    series: z.string().optional(),
    previous: reference('skills').optional(),
    featured: z.boolean().default(false),
    stage: z.object({
      tagline: z.string(),
      steps: z.array(z.string()).default([]),
      cover: z.string().optional(),
      coverAlt: z.string().optional(),
      coverPublic: z.boolean().default(false),
    }).optional(),
    version: z.string(),
    status: z.enum(['stable', 'experimental', 'archived']).default('stable'),
    summary: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    source: z.string(),
    references: z.array(z.object({ title: z.string(), path: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, skills };

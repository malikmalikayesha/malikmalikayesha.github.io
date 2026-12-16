import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each Markdown file in src/content/case-studies becomes a page at /case-studies/<file-name>/
const caseStudies = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(99),
    // Facts in the strip under the title
    meta: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    // Buttons under the summary and at the bottom
    links: z.array(z.object({ label: z.string(), href: z.string(), primary: z.boolean().optional() })).default([]),
    // Optional note shown beside the buttons, e.g. "code: private repository"
    note: z.string().optional(),
    // Optional screenshots: put the files in public/case-studies/ and list them here
    screenshots: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string() }))
      .default([]),
    // Optional "What I did" cards, shown before the Markdown body
    highlightsTitle: z.string().default('What I did'),
    highlights: z.array(z.object({ label: z.string(), text: z.string() })).default([]),
    // Slug of the case study the "next" link points to
    next: z.string().optional(),
  }),
});

export const collections = { caseStudies };

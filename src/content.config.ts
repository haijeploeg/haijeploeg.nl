import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        topic: z.string(),
        draft: z.boolean().default(false),
        // Optional cover, relative to the post, e.g. ./images/golden-paths.jpg
        cover: image().optional(),
        coverAlt: z.string().optional(),
        // Required for licensed photos (CC BY, CC BY-SA): shown under the cover
        coverCredit: z.string().optional(),
        coverCreditUrl: z.string().url().optional(),
        // File name shown on the generated card for the first code block, e.g. values.yaml. Default: snippet.<extension>.
        cardFile: z.string().optional(),
      })
      .refine((d) => !d.cover || d.coverAlt, { message: 'coverAlt is required when cover is set', path: ['coverAlt'] }),
});

// One file per talk. Frontmatter only; the body is free for your own notes and is not shown.
const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    event: z.string(),
    place: z.string().optional(),
    // The title links to the recording, else the slides. Leave both out and the title is plain text.
    video: z.string().url().optional(),
    slides: z.string().url().optional(),
    // Slug of a related post, e.g. golden-paths-not-golden-cages
    post: z.string().optional(),
  }),
});

// One file per role. The body (Markdown) is the description, shown when the role is expanded.
const cv = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cv' }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    from: z.number().int(),
    // Leave `to` out for a current role.
    to: z.number().int().optional(),
    // The employer when this is a client assignment (secondment), e.g. `via: Warpnet`.
    via: z.string().optional(),
    // One short line, shown on the collapsed role like a commit message.
    summary: z.string().optional(),
    stack: z.array(z.string()).optional(),
  }),
});

export const collections = { posts, talks, cv };

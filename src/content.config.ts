import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  author: z.string(),
  category: z.enum(['Guia', 'Atualidade']),
  revision: z.uuid().optional(),
});

const remoteBlogSchema = z.array(
  blogSchema.extend({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    html: z.string(),
    revision: z.uuid(),
  }),
);

function dashboardBlog(endpoint: string): Loader {
  return {
    name: 'nexus-blog',
    async load({ store, parseData }) {
      const automationSecret = import.meta.env.BLOG_CONTENT_AUTOMATION_SECRET;
      const response = await fetch(endpoint, {
        redirect: 'error',
        signal: AbortSignal.timeout(15_000),
        headers: automationSecret
          ? { 'x-vercel-protection-bypass': automationSecret }
          : undefined,
      });
      if (!response.ok)
        throw new Error(`O dashboard respondeu HTTP ${response.status} ao carregar o blog.`);

      const articles = remoteBlogSchema.parse(await response.json());
      const entries = await Promise.all(
        articles.map(async ({ slug, html, ...data }) => ({
          id: slug,
          data: await parseData({ id: slug, data }),
          rendered: { html },
        })),
      );
      store.clear();
      for (const entry of entries) store.set(entry);
    },
  };
}

const nexusOrigin = import.meta.env.BLOG_CONTENT_URL?.trim();
const blog = defineCollection({
  loader: nexusOrigin
    ? dashboardBlog(new URL('/api/blog', nexusOrigin).href)
    : glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: blogSchema,
});

export const collections = { blog };

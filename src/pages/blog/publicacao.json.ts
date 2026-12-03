import type { APIRoute } from 'astro';
import { getBlogPosts } from '../../lib/blog';

export const GET: APIRoute = async () => {
  const posts = await getBlogPosts();
  return new Response(
    JSON.stringify(
      Object.fromEntries(posts.map(({ id, data }) => [id, data.revision ?? 'arquivo'])),
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};

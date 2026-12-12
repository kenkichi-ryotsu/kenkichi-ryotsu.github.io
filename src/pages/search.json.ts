import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    slug: post.id,
    excerpt: post.data.excerpt,
    category: post.data.category,
    tags: post.data.tags,
    lang: post.data.lang,
    date: post.data.date.toISOString(),
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

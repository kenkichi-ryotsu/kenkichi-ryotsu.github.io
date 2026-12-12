import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, lang: 'en' | 'zh' = 'zh'): string {
  if (lang === 'zh') {
    return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function estimateReadingMinutes(body: string | undefined): number {
  if (!body) return 1;
  // Count CJK characters + English words
  const cjkChars = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  const nonCjkWords = body
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.ceil(cjkChars / 350 + nonCjkWords / 220);
  return Math.max(1, minutes);
}

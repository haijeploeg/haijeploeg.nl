import type { APIRoute } from 'astro';
import { getPosts, fmtDate, type Post } from '../../../lib';
import { renderCard } from '../../../card';

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { id: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Post };
  const png = await renderCard({ slug: post.id, body: post.body ?? '', description: post.data.description, topic: post.data.topic, date: fmtDate(post.data.date), file: post.data.cardFile });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

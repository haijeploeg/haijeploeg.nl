import { NAV } from './site';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// ponytail: 220 words a minute, code counted as words.
export const minutes = (p: Post) => Math.max(1, Math.round((p.body ?? '').split(/\s+/).length / 220));

// ISO dates: one width for every row, and the terminal's own format.
export const fmtDate = (d: Date) => d.toISOString().slice(0, 10);

export type Talk = { date: string; title: string; event: string; place?: string; slides?: string; video?: string; post?: string };
export type Role = CollectionEntry<'cv'>['data'] & { entry: CollectionEntry<'cv'> };

// Without any talk files, the talks page, its menu item and every link to it disappear.
export const hasTalks = async () => (await getCollection('talks')).length > 0;

// Navigation without Talks when there are none.
export async function getNav() {
  const talks = await hasTalks();
  return NAV.filter((l) => talks || l.href !== '/talks/');
}

// Talks, newest first, as plain objects with an ISO date.
export async function getTalks(): Promise<Talk[]> {
  const talks = await getCollection('talks');
  return talks
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map(({ data }) => ({ ...data, date: fmtDate(data.date) }));
}

// Roles, current first; among current roles the employer comes before its client assignments (`via`).
// `entry` is kept so the Markdown body can be rendered.
export async function getCV(): Promise<Role[]> {
  const roles = await getCollection('cv');
  return roles
    .sort((a, b) => (b.data.to ?? 9999) - (a.data.to ?? 9999) || Number(!!a.data.via) - Number(!!b.data.via) || b.data.from - a.data.from)
    .map((entry) => ({ ...entry.data, entry }));
}

import { getCollection } from 'astro:content';
import type { Lang } from './ui';

export async function listProjects(lang: Lang) {
  const en = await getCollection('projects', ({ data }) => !data.draft);
  if (lang === 'en') {
    return en.map((entry) => ({ entry, href: `/projects/${entry.slug}/`, fallback: false }));
  }
  const de = await getCollection('projects-de', ({ data }) => !data.draft);
  const deMap = new Map(de.map((e) => [e.slug, e]));
  return en.map((e) => {
    const d = deMap.get(e.slug);
    return d
      ? { entry: d, href: `/de/projects/${e.slug}/`, fallback: false }
      : { entry: e, href: `/projects/${e.slug}/`, fallback: true };
  });
}

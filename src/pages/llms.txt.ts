import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sortedProjects } from '../data/projects';
import { site } from '../data/site';

export const GET: APIRoute = async () => {
  const notes = (await getCollection('catatan', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const link = (title: string, path: string, summary: string) =>
    `- [${title}](${new URL(path, site.url).href}): ${summary}`;

  const body = [
    `# Portofolio ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Profil',
    '',
    link(site.name, '/', `Portofolio berbahasa Indonesia, keahlian, dan kontak di ${site.location}.`),
    link('English profile', site.englishProfile, 'Profil singkat dalam bahasa Inggris.'),
    link(site.githubHandle, site.github, 'Akun GitHub Muhammad Fianto.'),
    '',
    '## Studi kasus',
    '',
    ...sortedProjects.map((p) => link(p.title, `/proyek/${p.slug}/`, p.tagline)),
    '',
    '## Catatan teknis',
    '',
    ...notes.map((n) => link(n.data.title, `/catatan/${n.id}/`, n.data.summary)),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

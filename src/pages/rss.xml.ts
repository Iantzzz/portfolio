import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const notes = (await getCollection('catatan'))
    .filter((n) => !n.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const items = notes
    .map((note) => {
      const url = new URL(`/catatan/${note.id}/`, site.url).href;
      return `    <item>
      <title>${escape(note.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(note.data.summary)}</description>
      <pubDate>${note.data.date.toUTCString()}</pubDate>
      <category>${escape(note.data.topic)}</category>
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Catatan ${escape(site.name)}</title>
    <link>${new URL('/', site.url).href}</link>
    <description>Catatan teknis dari proyek nyata — arsitektur, toolchain, dan angka.</description>
    <language>id-ID</language>
    <atom:link href="${new URL('/rss.xml', site.url).href}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

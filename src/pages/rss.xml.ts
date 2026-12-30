import type { APIRoute } from 'astro';
import { site } from '../site.config.mjs';
import { getRecursos, esIndexable, fechaDe, urlDe } from '../lib/recursos';

// /rss.xml: los 30 recursos más recientes. Se genera al compilar desde el contenido.
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const recursos = (await getRecursos()).filter(esIndexable).slice(0, 30);
  const abs = (ruta: string) => new URL(ruta, site.url).href;
  const items = recursos
    .map((r) => {
      const url = abs(urlDe(r));
      return `    <item>
      <title>${esc(r.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${r.data.published.toUTCString()}</pubDate>
      <description>${esc(r.data.description)}</description>
    </item>`;
    })
    .join('\n');
  const ultima = recursos[0] ? fechaDe(recursos[0]) : new Date();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)}: recursos nuevos</title>
    <link>${site.url}</link>
    <description>${esc(site.description)}</description>
    <language>${esc(site.locale)}</language>
    <lastBuildDate>${ultima.toUTCString()}</lastBuildDate>
    <atom:link href="${abs('/rss.xml')}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
